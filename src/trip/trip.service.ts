import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTripInput } from './dto/create-trip.input';
import { UpdateTripInput } from './dto/update-trip.input';

@Injectable()
export class TripService {
    constructor(private prisma: PrismaService) { }

    async create(createTripInput: CreateTripInput) {
        const { items, ...tripData } = createTripInput;
        return this.prisma.trip.create({
            data: {
                ...tripData,
                items: items ? {
                    create: items,
                } : undefined,
            },
            include: {
                vehicle: true,
                driver: true,
                origin: true,
                destination: true,
                items: { include: { item: true } },
            },
        });
    }

    async findAll() {
        return this.prisma.trip.findMany({
            include: {
                vehicle: true,
                driver: true,
                origin: true,
                destination: true,
                items: { include: { item: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: number) {
        const trip = await this.prisma.trip.findUnique({
            where: { id },
            include: {
                vehicle: true,
                driver: true,
                origin: true,
                destination: true,
                items: { include: { item: true } },
            },
        });
        if (!trip) {
            throw new NotFoundException(`Trip with ID ${id} not found`);
        }
        return trip;
    }

    async update(id: number, updateTripInput: UpdateTripInput) {
        const { id: _, items, ...data } = updateTripInput;

        // Simplification: We don't support updating items here to keep it concise, 
        // though in a real app you'd handle nested updates/deletes.

        try {
            return await this.prisma.trip.update({
                where: { id },
                data,
                include: {
                    vehicle: true,
                    driver: true,
                    origin: true,
                    destination: true,
                    items: { include: { item: true } },
                },
            });
        } catch (error) {
            throw new NotFoundException(`Trip with ID ${id} not found`);
        }
    }

    async remove(id: number) {
        try {
            return await this.prisma.trip.delete({
                where: { id },
            });
        } catch (error) {
            throw new NotFoundException(`Trip with ID ${id} not found`);
        }
    }
}
