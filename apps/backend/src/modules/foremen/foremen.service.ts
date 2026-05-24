import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Foreman } from '@/database/entities'
import { CreateForemanDto } from './dto/foreman.dto'

@Injectable()
export class ForemenService {
  constructor(
    @InjectRepository(Foreman)
    private readonly repo: Repository<Foreman>,
  ) {}

  findAll(): Promise<Foreman[]> {
    return this.repo.find({ order: { fullName: 'ASC' } })
  }

  async findOne(id: number): Promise<Foreman> {
    const entity = await this.repo.findOne({ where: { id } })
    if (!entity) throw new NotFoundException('Бригадир не найден')
    return entity
  }

  async create(dto: CreateForemanDto): Promise<Foreman> {
    return this.repo.save(this.repo.create({ fullName: dto.fullName }))
  }

  async update(id: number, dto: CreateForemanDto): Promise<Foreman> {
    const entity = await this.findOne(id)
    entity.fullName = dto.fullName
    return this.repo.save(entity)
  }

  async remove(id: number): Promise<void> {
    const entity = await this.findOne(id)
    await this.repo.remove(entity)
  }
}
