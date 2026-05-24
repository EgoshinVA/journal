import { ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { WorkType } from '@/database/entities'
import { CreateWorkTypeDto } from './dto/work-type.dto'

@Injectable()
export class WorkTypesService {
  constructor(
    @InjectRepository(WorkType)
    private readonly repo: Repository<WorkType>,
  ) {}

  findAll(): Promise<WorkType[]> {
    return this.repo.find({ order: { name: 'ASC' } })
  }

  async findOne(id: number): Promise<WorkType> {
    const entity = await this.repo.findOne({ where: { id } })
    if (!entity) throw new NotFoundException('Вид работ не найден')
    return entity
  }

  async create(dto: CreateWorkTypeDto): Promise<WorkType> {
    const exists = await this.repo.findOne({ where: { name: dto.name } })
    if (exists) throw new ConflictException('Вид работ с таким названием уже существует')
    return this.repo.save(this.repo.create(dto))
  }

  async update(id: number, dto: CreateWorkTypeDto): Promise<WorkType> {
    const entity = await this.findOne(id)
    Object.assign(entity, dto)
    return this.repo.save(entity)
  }

  async remove(id: number): Promise<void> {
    const entity = await this.findOne(id)
    await this.repo.remove(entity)
  }
}
