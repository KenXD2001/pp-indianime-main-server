import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateStudioDto } from './dto/create-studio.dto';
import { UpdateStudioDto } from './dto/update-studio.dto';

@Injectable()
export class StudiosService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createStudioDto: CreateStudioDto) {
    return this.prisma.studio.create({ data: createStudioDto });
  }

  async findAll() {
    return this.prisma.studio.findMany({
      include: { _count: { select: { anime: true } } },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    const studio = await this.prisma.studio.findUnique({
      where: { id },
      include: { anime: true },
    });
    if (!studio) throw new NotFoundException('Studio not found');
    return studio;
  }

  async update(id: string, updateStudioDto: UpdateStudioDto) {
    await this.findOne(id);
    return this.prisma.studio.update({ where: { id }, data: updateStudioDto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.studio.delete({ where: { id } });
  }
}
