import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Client {
    @Field(() => Int)
    id!: number;

    @Field()
    name!: string;

    @Field({ nullable: true })
    taxId?: string;

    @Field({ nullable: true })
    contactEmail?: string;

    @Field({ nullable: true })
    contactPhone?: string;

    @Field(() => Boolean, { defaultValue: true })
    isActive!: boolean;

    @Field()
    createdAt!: Date;
}
