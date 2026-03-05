import { InputType, Field, Int } from '@nestjs/graphql';
import { IsEnum, IsInt, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { TripStatus } from '@prisma/client';

@InputType()
export class CreateTripItemInput {
    @Field(() => Int)
    @IsInt()
    itemId!: number;

    @Field(() => Int)
    @IsInt()
    quantity!: number;
}

@InputType()
export class CreateTripInput {
    @Field(() => Int, { nullable: true })
    @IsInt()
    @IsOptional()
    vehicleId?: number;

    @Field(() => Int, { nullable: true })
    @IsInt()
    @IsOptional()
    driverId?: number;

    @Field(() => Int, { nullable: true })
    @IsInt()
    @IsOptional()
    originLocationId?: number;

    @Field(() => Int, { nullable: true })
    @IsInt()
    @IsOptional()
    destinationLocationId?: number;

    @Field(() => TripStatus, { defaultValue: TripStatus.PENDING })
    @IsEnum(TripStatus)
    @IsOptional()
    status?: TripStatus;

    @Field({ nullable: true })
    @IsOptional()
    estimatedDeparture?: Date;

    @Field({ nullable: true })
    @IsOptional()
    actualArrival?: Date;

    @Field(() => [CreateTripItemInput], { nullable: true })
    @IsArray()
    @IsOptional()
    @ValidateNested({ each: true })
    @Type(() => CreateTripItemInput)
    items?: CreateTripItemInput[];
}
