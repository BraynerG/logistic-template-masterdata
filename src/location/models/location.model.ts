import { ObjectType, Field, Int, registerEnumType } from '@nestjs/graphql';
import { LocationType } from '@prisma/client';
import { Client } from '../../client/models/client.model';

registerEnumType(LocationType, {
    name: 'LocationType',
});

@ObjectType()
export class Location {
    @Field(() => Int)
    id!: number;

    @Field()
    name!: string;

    @Field(() => LocationType)
    type!: LocationType;

    @Field()
    address!: string;

    @Field(() => Int, { nullable: true })
    clientId?: number;

    @Field(() => Client, { nullable: true })
    client?: Client;

    @Field()
    createdAt!: Date;
}
