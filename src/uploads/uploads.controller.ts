import {
  Controller,
  Post,
  Delete,
  Param,
  Body,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  UploadedFiles,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { UploadsService } from './uploads.service';
import { JwtAuthGuard, RolesGuard, Roles } from '../common';
import { IsString, IsOptional, IsNumber } from 'class-validator';

const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB

class PresignRequestDto {
  @IsString()
  folder: string;

  @IsString()
  filename: string;

  @IsString()
  contentType: string;

  @IsNumber()
  @IsOptional()
  expiresIn?: number;
}

@ApiTags('Uploads')
@Controller('api/v1/uploads')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
@ApiBearerAuth()
export class UploadsController {
  constructor(private readonly uploadsService: UploadsService) {}

  @Post('presign')
  @ApiOperation({
    summary: 'Get a presigned URL for direct-to-S3 upload (admin only)',
  })
  @ApiBody({ type: PresignRequestDto })
  async presignUpload(@Body() dto: PresignRequestDto) {
    const allowedFolders = [
      'posters',
      'banners',
      'thumbnails',
      'previews',
      'original',
      'subtitles',
    ];
    if (!allowedFolders.includes(dto.folder)) {
      throw new BadRequestException(
        `Invalid folder. Allowed: ${allowedFolders.join(', ')}`,
      );
    }

    if (!dto.filename || !dto.contentType) {
      throw new BadRequestException('filename and contentType are required');
    }

    return this.uploadsService.generatePresignedUrlAsync(
      dto.folder,
      dto.filename,
      dto.contentType,
      dto.expiresIn ?? 3600,
    );
  }

  @Post(':folder')
  @ApiOperation({
    summary: 'Upload a single file via multipart (admin only, for small files)',
  })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: MAX_IMAGE_SIZE },
    }),
  )
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Param('folder') folder: string,
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const allowedFolders = [
      'posters',
      'banners',
      'thumbnails',
      'previews',
      'subtitles',
    ];
    if (!allowedFolders.includes(folder)) {
      throw new BadRequestException(
        `Invalid folder. Allowed: ${allowedFolders.join(', ')}`,
      );
    }

    return this.uploadsService.uploadFile(file, folder);
  }

  @Post(':folder/multiple')
  @ApiOperation({ summary: 'Upload multiple files (admin only)' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FilesInterceptor('files', 10, {
      limits: { fileSize: MAX_IMAGE_SIZE },
    }),
  )
  async uploadMultiple(
    @UploadedFiles() files: Express.Multer.File[],
    @Param('folder') folder: string,
  ) {
    if (!files || files.length === 0) {
      throw new BadRequestException('No files uploaded');
    }

    return this.uploadsService.uploadMultiple(files, folder);
  }

  @Delete()
  @ApiOperation({ summary: 'Delete a file (admin only)' })
  async deleteFile(@Body('url') url: string) {
    if (!url) {
      throw new BadRequestException('URL is required');
    }
    return this.uploadsService.deleteFile(url);
  }
}
