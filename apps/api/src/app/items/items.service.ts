import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateItemDto, UpdateItemDto } from './dto/item.dto';

@Injectable()
export class ItemsService {
    constructor(private prisma: PrismaService) { }

    async create(userId: number, dto: CreateItemDto) {
        return this.prisma.item.create({
            data: {
                ...dto,
                userId,
            },
        });
    }

    async findAll(userId: number) {
        return this.prisma.item.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(userId: number, id: number) {
        const item = await this.prisma.item.findUnique({
            where: { id },
        });

        if (!item || item.userId !== userId) {
            throw new NotFoundException('Item not found');
        }

        return item;
    }

    async update(userId: number, id: number, dto: UpdateItemDto) {
        await this.findOne(userId, id); // Ensure item exists and belongs to user

        return this.prisma.item.update({
            where: { id },
            data: dto,
        });
    }

    async delete(userId: number, id: number) {
        await this.findOne(userId, id); // Ensure item exists and belongs to user

        return this.prisma.item.delete({
            where: { id },
        });
    }
}
