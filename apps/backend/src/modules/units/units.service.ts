import { ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Unit } from '@/database/entities'
import { CreateUnitDto } from './dto/unit.dto'

@Injectable()
export class UnitsService {
  constructor(
    @InjectRepository(Unit)
    private readonly repo: Repository<Unit>,
  ) {}

  findAll(): Promise<Unit[]> {
    return this.repo.find({ order: { name: 'ASC' } })
  }

  async findOne(id: number): Promise<Unit> {
    const entity = await this.repo.findOne({ where: { id } })
    if (!entity) throw new NotFoundException('Единица измерения не найдена')
    return entity
  }

  async create(dto: CreateUnitDto): Promise<Unit> {
    const exists = await this.repo.findOne({ where: { name: dto.name } })
    if (exists) throw new ConflictException('Единица измерения уже существует')
    return this.repo.save(this.repo.create(dto))
  }

  async update(id: number, dto: CreateUnitDto): Promise<Unit> {
    const entity = await this.findOne(id)
    Object.assign(entity, dto)
    return this.repo.save(entity)
  }

  async remove(id: number): Promise<void> {
    const entity = await this.findOne(id)
    await this.repo.remove(entity)
  }
}
