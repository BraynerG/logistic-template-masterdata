import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { GraphQLJSON } from 'graphql-type-json';

@InputType()
export class CreateItemInput {
    @Field()
    @IsString()
    @IsNotEmpty()
    sku!: string;

    @Field()
    @IsString()
    @IsNotEmpty()
    name!: string;

    @Field(() => GraphQLJSON, { nullable: true })
    @IsOptional()
    customAttributes?: any;
}
