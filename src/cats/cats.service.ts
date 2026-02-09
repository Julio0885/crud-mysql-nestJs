import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Cat } from './entities/cat.entity';
import { Breed } from 'src/breeds/entities/breed.entity';

@Injectable()
export class CatsService {

  constructor(
    @InjectRepository(Cat)
    private readonly catRepository: Repository<Cat>,

    @InjectRepository(Breed)
    private readonly breedRepository: Repository<Breed>
  ) {}

  async create(createCatDto: CreateCatDto) {
    
    const breed = await this.breedRepository.findOneBy({ name: createCatDto.breed });

    if (!breed) {
      throw new BadRequestException(`Breed not found`);
    }
    return await this.catRepository.save({
      ...createCatDto,
      breed,
    });
    
  }

  async findAll() {
    return await this.catRepository.find();
  }

  async findOne(id: number) {
    const cat = await this.catRepository.findOneBy({ id });
    if (!cat) {
      throw new NotFoundException(`Cat with id ${id} not found`);
    }
    return cat;
  }

  async update(id: number, updateCatDto: UpdateCatDto) {
    const cat = await this.catRepository.findOneBy({ id });
    
    if (!cat) {
      throw new NotFoundException(`Cat with id ${id} not found`);
    }

    // If breed is provided, validate it exists
    if (updateCatDto.breed) {
      const breed = await this.breedRepository.findOneBy({ name: updateCatDto.breed });
      if (!breed) {
        throw new BadRequestException(`Breed not found`);
      }
      cat.breed = breed;
    }

    // Update other fields
    if (updateCatDto.name) {
      cat.name = updateCatDto.name;
    }
    if (updateCatDto.age) {
      cat.age = updateCatDto.age;
    }

    return await this.catRepository.save(cat);
  }

  async remove(id: number) {
    const result = await this.catRepository.softDelete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Cat with id ${id} not found`);
    }
    return { deleted: result.affected === 1 };
  }
}
