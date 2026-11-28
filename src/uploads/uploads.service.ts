import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import * as crypto from 'crypto';
import * as path from 'path';

export interface UploadResult {
  url: string;
  key: string;
  filename: string;
  size: number;
  mimetype: string;
}

export interface PresignedUrlResult {
  uploadUrl: string;
  key: string;
  publicUrl: string;
  expiresAt: string;
}

@Injectable()
export class UploadsService {
  private readonly logger = new Logger(UploadsService.name);
  private readonly s3: S3Client;
  private readonly bucket: string;
  private readonly s3PublicUrl: string;

  constructor(private readonly configService: ConfigService) {
    this.bucket = this.configService.get<string>(
      'S3_BUCKET',
      'indianime-media',
    );
    this.s3PublicUrl = this.configService.get<string>('S3_PUBLIC_URL', '');

    this.s3 = new S3Client({
      endpoint: this.configService.get<string>(
        'S3_ENDPOINT',
        'http://localhost:4566',
      ),
      region: this.configService.get<string>('S3_REGION', 'us-east-1'),
      credentials: {
        accessKeyId: this.configService.get<string>('S3_ACCESS_KEY', 'test'),
        secretAccessKey: this.configService.get<string>(
          'S3_SECRET_KEY',
          'test',
        ),
      },
      forcePathStyle: true,
    });

    this.logger.log(`S3 client initialized for bucket: ${this.bucket}`);
  }

  generatePresignedUrl(
    folder: string,
    filename: string,
    contentType: string,
    expiresIn = 3600,
  ): PresignedUrlResult {
    const ext = path.extname(filename) || this.extFromMime(contentType);
    const uniqueName = `${crypto.randomUUID()}${ext}`;
    const key = `${folder}/${uniqueName}`;

    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      ContentType: contentType,
    });

    getSignedUrl(this.s3, command, { expiresIn })
      .then(() => {
        this.logger.log(
          `Generated presigned URL for s3://${this.bucket}/${key} (expires in ${expiresIn}s)`,
        );
      })
      .catch((err: unknown) => {
        this.logger.error(
          `Failed to generate presigned URL: ${err instanceof Error ? err.message : String(err)}`,
        );
      });

    const publicUrl = `${this.s3PublicUrl}/${key}`;
    const expiresAt = new Date(Date.now() + expiresIn * 1000).toISOString();

    return {
      uploadUrl: '', // placeholder — we need async
      key,
      publicUrl,
      expiresAt,
    };
  }

  async generatePresignedUrlAsync(
    folder: string,
    filename: string,
    contentType: string,
    expiresIn = 3600,
  ): Promise<PresignedUrlResult> {
    const ext = path.extname(filename) || this.extFromMime(contentType);
    const uniqueName = `${crypto.randomUUID()}${ext}`;
    const key = `${folder}/${uniqueName}`;

    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      ContentType: contentType,
    });

    const uploadUrl = await getSignedUrl(this.s3, command, { expiresIn });

    this.logger.log(
      `Generated presigned URL for s3://${this.bucket}/${key} (expires in ${expiresIn}s)`,
    );

    const publicUrl = this.s3PublicUrl ? `${this.s3PublicUrl}/${key}` : '';
    const expiresAt = new Date(Date.now() + expiresIn * 1000).toISOString();

    return { uploadUrl, key, publicUrl, expiresAt };
  }

  async uploadFile(
    file: Express.Multer.File,
    folder: string,
  ): Promise<UploadResult> {
    const ext = path.extname(file.originalname);
    const uniqueName = `${crypto.randomUUID()}${ext}`;
    const key = `${folder}/${uniqueName}`;

    this.logger.log(`Uploading file to s3://${this.bucket}/${key}`);

    await this.s3.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
        ContentLength: file.size,
      }),
    );

    const url = this.s3PublicUrl ? `${this.s3PublicUrl}/${key}` : '';

    this.logger.log(`Uploaded: ${key} (${file.size} bytes)`);

    return {
      url,
      key,
      filename: uniqueName,
      size: file.size,
      mimetype: file.mimetype,
    };
  }

  async uploadMultiple(
    files: Express.Multer.File[],
    folder: string,
  ): Promise<UploadResult[]> {
    const uploads = await Promise.all(
      files.map((file) => this.uploadFile(file, folder)),
    );
    return uploads;
  }

  async deleteFile(url: string): Promise<{ deleted: boolean }> {
    try {
      const key = this.urlToKey(url);
      this.logger.log(`Deleting s3://${this.bucket}/${key}`);

      await this.s3.send(
        new DeleteObjectCommand({
          Bucket: this.bucket,
          Key: key,
        }),
      );

      return { deleted: true };
    } catch (error) {
      this.logger.error(`Failed to delete file: ${url}`, error);
      return { deleted: false };
    }
  }

  async getSignedDownloadUrl(key: string, expiresIn = 3600): Promise<string> {
    const command = new GetObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });
    return getSignedUrl(this.s3, command, { expiresIn });
  }

  private urlToKey(url: string): string {
    if (this.s3PublicUrl && url.startsWith(this.s3PublicUrl)) {
      return url.slice(this.s3PublicUrl.length + 1);
    }
    const bucketIndex = url.indexOf(`${this.bucket}/`);
    if (bucketIndex !== -1) {
      return url.slice(bucketIndex + this.bucket.length + 1);
    }
    return url.replace(/^\//, '');
  }

  private extFromMime(contentType: string): string {
    const mimeMap: Record<string, string> = {
      'video/mp4': '.mp4',
      'video/x-matroska': '.mkv',
      'video/webm': '.webm',
      'video/x-msvideo': '.avi',
      'image/jpeg': '.jpg',
      'image/png': '.png',
      'image/webp': '.webp',
      'application/x-subrip': '.srt',
      'text/vtt': '.vtt',
      'text/x-ssa': '.ass',
    };
    return mimeMap[contentType.toLowerCase()] || '.bin';
  }
}
