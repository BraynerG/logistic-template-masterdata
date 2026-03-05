import { ObjectType, Field, Int, registerEnumType } from '@nestjs/graphql';
import { TripStatus } from '@prisma/client';
import { Vehicle } from '../../vehicle/models/vehicle.model';
import { Driver } from '../../driver/models/driver.model';
import { Location } from '../../location/models/location.model';
import { TripItem } from './trip-item.model';

registerEnumType(TripStatus, {
    name: 'TripStatus',
});

@ObjectType()
export class Trip {
    @Field(() => Int)
    id!: number;

    @Field(() => Int, { nullable: true })
    vehicleId?: number;

    @Field(() => Int, { nullable: true })
    driverId?: number;

    @Field(() => Int, { nullable: true })
    originLocationId?: number;

    @Field(() => Int, { nullable: true })
    destinationLocationId?: number;

    @Field(() => TripStatus)
    status!: TripStatus;

    @Field({ nullable: true })
    estimatedDeparture?: Date;

    @Field({ nullable: true })
    actualArrival?: Date;

    @Field()
    createdAt!: Date;

    @Field(() => Vehicle, { nullable: true })
    vehicle?: Vehicle;

    @Field(() => Driver, { nullable: true })
    driver?: Driver;

    @Field(() => Location, { nullable: true })
    origin?: Location;

    @Field(() => Location, { nullable: true })
    destination?: Location;

    @Field(() => [TripItem], { nullable: true })
    items?: TripItem[];
}
