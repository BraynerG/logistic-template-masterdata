import { InputType, Field, Int } from '@nestjs/graphql';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { LocationType } from '@prisma/client';

@InputType()
export class CreateLocationInput {
    @Field()
    @IsString()
    @IsNotEmpty()
    name!: string;

    @Field(() => LocationType)
    @IsEnum(LocationType)
    type!: LocationType;

    @Field()
    @IsString()
    @IsNotEmpty()
    address!: string;

    @Field(() => Int, { nullable: true })
    @IsOptional()
    clientId?: number;
}
