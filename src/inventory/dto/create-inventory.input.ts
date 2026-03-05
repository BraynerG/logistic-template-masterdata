import { InputType, Field, Int } from '@nestjs/graphql';
import { IsInt, IsNotEmpty, IsOptional, Min } from 'class-validator';

@InputType()
export class CreateInventoryInput {
    @Field(() => Int, { nullable: true })
    @IsInt()
    @IsOptional()
    locationId?: number;

    @Field(() => Int, { nullable: true })
    @IsInt()
    @IsOptional()
    itemId?: number;

    @Field(() => Int)
    @IsInt()
    @Min(0)
    quantity!: number;
}
