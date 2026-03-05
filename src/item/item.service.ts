import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateItemInput } from './dto/create-item.input';
import { UpdateItemInput } from './dto/update-item.input';

@Injectable()
export class ItemService {
    constructor(private prisma: PrismaService) { }

    async create(createItemInput: CreateItemInput) {
        return this.prisma.item.create({
            data: createItemInput,
        });
    }

    async findAll() {
        return this.prisma.item.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: number) {
        const item = await this.prisma.item.findUnique({
            where: { id },
        });
        if (!item) {
            throw new NotFoundException(`Item with ID ${id} not found`);
        }
        return item;
    }

    async update(id: number, updateItemInput: UpdateItemInput) {
        const { id: _, ...data } = updateItemInput;
        try {
            return await this.prisma.item.update({
                where: { id },
                data,
            });
        } catch (error) {
            throw new NotFoundException(`Item with ID ${id} not found`);
        }
    }

    async remove(id: number) {
        try {
            return await this.prisma.item.delete({
                where: { id },
            });
        } catch (error) {
            throw new NotFoundException(`Item with ID ${id} not found`);
        }
    }
}
