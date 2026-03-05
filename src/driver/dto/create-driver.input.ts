import { InputType, Field } from '@nestjs/graphql';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { DriverStatus } from '@prisma/client';

@InputType()
export class CreateDriverInput {
    @Field()
    @IsString()
    @IsNotEmpty()
    name!: string;

    @Field()
    @IsString()
    @IsNotEmpty()
    nationalId!: string;

    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    phone?: string;

    @Field(() => DriverStatus, { defaultValue: DriverStatus.AVAILABLE })
    @IsEnum(DriverStatus)
    @IsOptional()
    status?: DriverStatus;
}
