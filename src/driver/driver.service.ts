import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDriverInput } from './dto/create-driver.input';
import { UpdateDriverInput } from './dto/update-driver.input';

@Injectable()
export class DriverService {
    constructor(private prisma: PrismaService) { }

    async create(createDriverInput: CreateDriverInput) {
        return this.prisma.driver.create({
            data: createDriverInput,
        });
    }

    async findAll() {
        return this.prisma.driver.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: number) {
        const driver = await this.prisma.driver.findUnique({
            where: { id },
        });
        if (!driver) {
            throw new NotFoundException(`Driver with ID ${id} not found`);
        }
        return driver;
    }

    async update(id: number, updateDriverInput: UpdateDriverInput) {
        const { id: _, ...data } = updateDriverInput;
        try {
            return await this.prisma.driver.update({
                where: { id },
                data,
            });
        } catch (error) {
            throw new NotFoundException(`Driver with ID ${id} not found`);
        }
    }

    async remove(id: number) {
        try {
            return await this.prisma.driver.delete({
                where: { id },
            });
        } catch (error) {
            throw new NotFoundException(`Driver with ID ${id} not found`);
        }
    }
}
