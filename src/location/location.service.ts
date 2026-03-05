import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLocationInput } from './dto/create-location.input';
import { UpdateLocationInput } from './dto/update-location.input';

@Injectable()
export class LocationService {
    constructor(private prisma: PrismaService) { }

    async create(createLocationInput: CreateLocationInput) {
        return this.prisma.location.create({
            data: createLocationInput,
            include: { client: true },
        });
    }

    async findAll() {
        return this.prisma.location.findMany({
            include: { client: true },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: number) {
        const location = await this.prisma.location.findUnique({
            where: { id },
            include: { client: true },
        });
        if (!location) {
            throw new NotFoundException(`Location with ID ${id} not found`);
        }
        return location;
    }

    async update(id: number, updateLocationInput: UpdateLocationInput) {
        const { id: _, ...data } = updateLocationInput;
        try {
            return await this.prisma.location.update({
                where: { id },
                data,
                include: { client: true },
            });
        } catch (error) {
            throw new NotFoundException(`Location with ID ${id} not found`);
        }
    }

    async remove(id: number) {
        try {
            return await this.prisma.location.delete({
                where: { id },
            });
        } catch (error) {
            throw new NotFoundException(`Location with ID ${id} not found`);
        }
    }
}
