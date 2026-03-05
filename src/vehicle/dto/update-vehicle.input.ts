import { InputType, Field, PartialType, Int } from '@nestjs/graphql';
import { CreateVehicleInput } from './create-vehicle.input';

@InputType()
export class UpdateVehicleInput extends PartialType(CreateVehicleInput) {
    @Field(() => Int)
    id!: number;
}
