import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Item } from '../../item/models/item.model';

@ObjectType()
export class TripItem {
    @Field(() => Int)
    id!: number;

    @Field(() => Int, { nullable: true })
    tripId?: number;

    @Field(() => Int, { nullable: true })
    itemId?: number;

    @Field(() => Int)
    quantity!: number;

    @Field(() => Item, { nullable: true })
    item?: Item;
}
