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
import { ApiTags, ApiOperation, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { UploadsService } from './uploads.service';
import { JwtAuthGuard, RolesGuard, Roles } from '../common';

@ApiTags('Uploads')
@Controller('api/v1/uploads')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
@ApiBearerAuth()
export class UploadsController {
  constructor(private readonly uploadsService: UploadsService) {}

  @Post(':folder')
  @ApiOperation({ summary: 'Upload a single file (admin only)' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Param('folder') folder: string,
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const allowedFolders = ['posters', 'banners', 'thumbnails', 'previews', 'original', 'subtitles'];
    if (!allowedFolders.includes(folder)) {
      throw new BadRequestException(`Invalid folder. Allowed: ${allowedFolders.join(', ')}`);
    }

    return this.uploadsService.uploadFile(file, folder);
  }

  @Post(':folder/multiple')
  @ApiOperation({ summary: 'Upload multiple files (admin only)' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FilesInterceptor('files'))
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
