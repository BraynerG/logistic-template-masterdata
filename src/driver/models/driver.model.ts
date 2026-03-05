import { ObjectType, Field, Int, registerEnumType } from '@nestjs/graphql';
import { DriverStatus } from '@prisma/client';

registerEnumType(DriverStatus, {
    name: 'DriverStatus',
});

@ObjectType()
export class Driver {
    @Field(() => Int)
    id!: number;

    @Field()
    name!: string;

    @Field()
    nationalId!: string;

    @Field({ nullable: true })
    phone?: string;

    @Field(() => DriverStatus)
    status!: DriverStatus;

    @Field()
    createdAt!: Date;
}
