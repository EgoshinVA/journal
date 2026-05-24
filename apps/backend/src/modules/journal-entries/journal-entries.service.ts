import {
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { PaginatedResponseDto } from '@/common/dto/pagination.dto'
import { JournalEntry, User, UserRole } from '@/database/entities'
import {
  CreateJournalEntryDto,
  JournalEntryFiltersDto,
  UpdateJournalEntryDto,
} from './dto/journal-entry.dto'

@Injectable()
export class JournalEntriesService {
  private readonly logger = new Logger(JournalEntriesService.name)

  constructor(
    @InjectRepository(JournalEntry)
    private readonly repo: Repository<JournalEntry>,
  ) {}

  async findAll(
    filters: JournalEntryFiltersDto,
  ): Promise<PaginatedResponseDto<JournalEntry>> {
    const {
      dateFrom,
      dateTo,
      workTypeId,
      foremanId,
      page,
      limit,
      sortBy = 'workDate',
      sortOrder = 'DESC',
    } = filters

    const qb = this.repo
      .createQueryBuilder('entry')
      .leftJoinAndSelect('entry.workType', 'workType')
      .leftJoinAndSelect('entry.unit', 'unit')
      .leftJoinAndSelect('entry.foreman', 'foreman')
      .leftJoinAndSelect('entry.createdBy', 'createdBy')
      .where('entry.deletedAt IS NULL')

    if (dateFrom) {
      qb.andWhere('entry.workDate >= :dateFrom', { dateFrom })
    }
    if (dateTo) {
      qb.andWhere('entry.workDate <= :dateTo', { dateTo })
    }
    if (workTypeId) {
      qb.andWhere('entry.workTypeId = :workTypeId', { workTypeId })
    }
    if (foremanId) {
      qb.andWhere('entry.foremanId = :foremanId', { foremanId })
    }

    const sortColumn = sortBy === 'workDate' ? 'entry.workDate' : 'entry.createdAt'
    qb.orderBy(sortColumn, sortOrder)

    const offset = (page - 1) * limit
    qb.skip(offset).take(limit)

    const [data, total] = await qb.getManyAndCount()

    return new PaginatedResponseDto(data, total, page, limit)
  }

  async findOne(id: number): Promise<JournalEntry> {
    const entry = await this.repo.findOne({
      where: { id },
      relations: ['workType', 'unit', 'foreman', 'createdBy'],
    })
    if (!entry) throw new NotFoundException('Запись журнала не найдена')
    return entry
  }

  async create(dto: CreateJournalEntryDto, user: User): Promise<JournalEntry> {
    const entry = this.repo.create({
      ...dto,
      createdById: user.id,
    })
    const saved = await this.repo.save(entry)
    this.logger.log(`Entry #${saved.id} created by user #${user.id}`)
    return this.findOne(saved.id)
  }

  async update(
    id: number,
    dto: UpdateJournalEntryDto,
    user: User,
  ): Promise<JournalEntry> {
    const entry = await this.findOne(id)
    this.assertCanModify(entry, user)

    Object.assign(entry, dto)
    await this.repo.save(entry)
    this.logger.log(`Entry #${id} updated by user #${user.id}`)
    return this.findOne(id)
  }

  async remove(id: number, user: User): Promise<void> {
    const entry = await this.findOne(id)
    this.assertCanModify(entry, user)

    // soft delete через TypeORM deletedAt
    await this.repo.softDelete(id)
    this.logger.log(`Entry #${id} soft-deleted by user #${user.id}`)
  }

  /**
   * Пользователь может изменять только свои записи.
   * Admin может изменять любые.
   */
  private assertCanModify(entry: JournalEntry, user: User): void {
    if (user.role === UserRole.ADMIN) return
    if (entry.createdById !== user.id) {
      throw new ForbiddenException('Вы можете редактировать только свои записи')
    }
  }
}
