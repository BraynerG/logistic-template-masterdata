import { InputType, Field, Float } from '@nestjs/graphql';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { VehicleStatus } from '@prisma/client';

@InputType()
export class CreateVehicleInput {
    @Field()
    @IsString()
    @IsNotEmpty()
    plate!: string;

    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    type?: string;

    @Field(() => Float, { nullable: true })
    @IsNumber()
    @IsOptional()
    capacityKg?: number;

    @Field(() => Float, { nullable: true })
    @IsNumber()
    @IsOptional()
    capacityVolume?: number;

    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    owner?: string;

    @Field(() => VehicleStatus, { defaultValue: VehicleStatus.AVAILABLE })
    @IsEnum(VehicleStatus)
    @IsOptional()
    status?: VehicleStatus;
}
