import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInventoryInput } from './dto/create-inventory.input';
import { UpdateInventoryInput } from './dto/update-inventory.input';

@Injectable()
export class InventoryService {
    constructor(private prisma: PrismaService) { }

    async create(createInventoryInput: CreateInventoryInput) {
        return this.prisma.inventory.create({
            data: createInventoryInput,
            include: { location: true, item: true },
        });
    }

    async findAll() {
        return this.prisma.inventory.findMany({
            include: { location: true, item: true },
            orderBy: { updatedAt: 'desc' },
        });
    }

    async findOne(id: number) {
        const inventory = await this.prisma.inventory.findUnique({
            where: { id },
            include: { location: true, item: true },
        });
        if (!inventory) {
            throw new NotFoundException(`Inventory with ID ${id} not found`);
        }
        return inventory;
    }

    async update(id: number, updateInventoryInput: UpdateInventoryInput) {
        const { id: _, ...data } = updateInventoryInput;
        try {
            return await this.prisma.inventory.update({
                where: { id },
                data,
                include: { location: true, item: true },
            });
        } catch (error) {
            throw new NotFoundException(`Inventory with ID ${id} not found`);
        }
    }

    async remove(id: number) {
        try {
            return await this.prisma.inventory.delete({
                where: { id },
            });
        } catch (error) {
            throw new NotFoundException(`Inventory with ID ${id} not found`);
        }
    }
}
