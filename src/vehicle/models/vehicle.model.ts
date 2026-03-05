import { ObjectType, Field, Int, Float, registerEnumType } from '@nestjs/graphql';
import { VehicleStatus } from '@prisma/client';

registerEnumType(VehicleStatus, {
    name: 'VehicleStatus',
});

@ObjectType()
export class Vehicle {
    @Field(() => Int)
    id!: number;

    @Field()
    plate!: string;

    @Field({ nullable: true })
    type?: string;

    @Field(() => Float, { nullable: true })
    capacityKg?: number;

    @Field(() => Float, { nullable: true })
    capacityVolume?: number;

    @Field({ nullable: true })
    owner?: string;

    @Field(() => VehicleStatus)
    status!: VehicleStatus;

    @Field()
    createdAt!: Date;
}
