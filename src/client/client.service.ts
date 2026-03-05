import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClientInput } from './dto/create-client.input';
import { UpdateClientInput } from './dto/update-client.input';

@Injectable()
export class ClientService {
    constructor(private prisma: PrismaService) { }

    async create(createClientInput: CreateClientInput) {
        return this.prisma.client.create({
            data: createClientInput,
        });
    }

    async findAll() {
        return this.prisma.client.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: number) {
        const client = await this.prisma.client.findUnique({
            where: { id },
        });
        if (!client) {
            throw new NotFoundException(`Client with ID ${id} not found`);
        }
        return client;
    }

    async update(id: number, updateClientInput: UpdateClientInput) {
        const { id: _, ...data } = updateClientInput;
        try {
            return await this.prisma.client.update({
                where: { id },
                data,
            });
        } catch (error) {
            throw new NotFoundException(`Client with ID ${id} not found`);
        }
    }

    async remove(id: number) {
        try {
            return await this.prisma.client.delete({
                where: { id },
            });
        } catch (error) {
            throw new NotFoundException(`Client with ID ${id} not found`);
        }
    }
}
