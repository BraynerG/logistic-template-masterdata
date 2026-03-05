import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVehicleInput } from './dto/create-vehicle.input';
import { UpdateVehicleInput } from './dto/update-vehicle.input';
import { Vehicle } from '@prisma/client';

@Injectable()
export class VehicleService {
    constructor(private prisma: PrismaService) { }

    async create(createVehicleInput: CreateVehicleInput): Promise<Vehicle> {
        return this.prisma.vehicle.create({
            data: {
                ...createVehicleInput,
                capacityKg: createVehicleInput.capacityKg,
                capacityVolume: createVehicleInput.capacityVolume,
            },
        });
    }

    async findAll(): Promise<Vehicle[]> {
        return this.prisma.vehicle.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: number): Promise<Vehicle> {
        const vehicle = await this.prisma.vehicle.findUnique({
            where: { id },
        });
        if (!vehicle) {
            throw new NotFoundException(`Vehicle with ID ${id} not found`);
        }
        return vehicle;
    }

    async update(id: number, updateVehicleInput: UpdateVehicleInput): Promise<Vehicle> {
        const { id: _, ...data } = updateVehicleInput;
        try {
            return await this.prisma.vehicle.update({
                where: { id },
                data,
            });
        } catch (error) {
            throw new NotFoundException(`Vehicle with ID ${id} not found`);
        }
    }

    async remove(id: number): Promise<Vehicle> {
        try {
            return await this.prisma.vehicle.delete({
                where: { id },
            });
        } catch (error) {
            throw new NotFoundException(`Vehicle with ID ${id} not found`);
        }
    }
}
