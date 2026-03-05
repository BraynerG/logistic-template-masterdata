import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Location } from '../../location/models/location.model';
import { Item } from '../../item/models/item.model';

@ObjectType()
export class Inventory {
    @Field(() => Int)
    id!: number;

    @Field(() => Int, { nullable: true })
    locationId?: number;

    @Field(() => Int, { nullable: true })
    itemId?: number;

    @Field(() => Int)
    quantity!: number;

    @Field(() => Location, { nullable: true })
    location?: Location;

    @Field(() => Item, { nullable: true })
    item?: Item;

    @Field()
    updatedAt!: Date;
}
