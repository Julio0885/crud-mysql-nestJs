import { IsString, Min, MinLength } from "class-validator";

export class CreateBreedDto {

    @IsString()
    @MinLength(3)
    name: string;
}
