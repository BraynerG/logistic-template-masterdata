import { ObjectType, Field, Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';

@ObjectType()
export class Item {
    @Field(() => Int)
    id!: number;

    @Field()
    sku!: string;

    @Field()
    name!: string;

    @Field(() => GraphQLJSON, { nullable: true })
    customAttributes?: any;

    @Field()
    createdAt!: Date;
}
