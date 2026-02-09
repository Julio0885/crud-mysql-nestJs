import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { CreateBreedDto } from './dto/create-breed.dto';
import { UpdateBreedDto } from './dto/update-breed.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Breed } from './entities/breed.entity';

@Injectable()
export class BreedsService {

  constructor(

    @InjectRepository(Breed)
    private readonly breedRepository: Repository<Breed>

  ) {}

  async create(createBreedDto: CreateBreedDto) {
    return await this.breedRepository.save(createBreedDto);
  }

  async findAll() {
    return await this.breedRepository.find();
  }

  async findOne(id: number) {
    const breed = await this.breedRepository.findOneBy({ id });
        if (!breed) {
          throw new NotFoundException(`Breed with id ${id} not found`);
        }
        return breed;
  }

  async update(id: number, updateBreedDto: UpdateBreedDto) {
    const breed = await this.breedRepository.findOneBy({ id });
    
    if (!breed) {
      throw new NotFoundException(`Breed with id ${id} not found`);
    }

    // Validate if breed name already exists (if changing name)
    if (updateBreedDto.name && updateBreedDto.name !== breed.name) {
      const existingBreed = await this.breedRepository.findOneBy({ name: updateBreedDto.name });
      if (existingBreed) {
        throw new BadRequestException(`Breed with name "${updateBreedDto.name}" already exists`);
      }
    }

    breed.name = updateBreedDto.name || breed.name;
    return await this.breedRepository.save(breed);
  }

  async remove(id: number) {
    const breed = await this.breedRepository.findOneBy({ id });
    
    if (!breed) {
      throw new NotFoundException(`Breed with id ${id} not found`);
    }

    const result = await this.breedRepository.softDelete(id);
    return { deleted: result.affected === 1 };
  }
}
