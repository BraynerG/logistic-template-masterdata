import { InputType, Field } from '@nestjs/graphql';
import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

@InputType()
export class CreateClientInput {
    @Field()
    @IsString()
    @IsNotEmpty()
    name!: string;

    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    taxId?: string;

    @Field({ nullable: true })
    @IsEmail()
    @IsOptional()
    contactEmail?: string;

    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    contactPhone?: string;

    @Field({ nullable: true, defaultValue: true })
    @IsBoolean()
    @IsOptional()
    isActive?: boolean;
}
