import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import * as bcrypt from 'bcrypt'
import { Repository } from 'typeorm'
import { User, UserRole } from '@/database/entities'
import { CreateUserDto, UpdateUserDto } from './dto/user.dto'

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  findAll(): Promise<User[]> {
    return this.repo.find({ order: { fullName: 'ASC' } })
  }

  async findOne(id: number): Promise<User> {
    const user = await this.repo.findOne({ where: { id } })
    if (!user) throw new NotFoundException('Пользователь не найден')
    return user
  }

  async create(dto: CreateUserDto): Promise<User> {
    const exists = await this.repo.findOne({ where: { email: dto.email } })
    if (exists) throw new ConflictException('Пользователь с таким email уже существует')

    const passwordHash = await bcrypt.hash(dto.password, 10)
    return this.repo.save(
      this.repo.create({
        email: dto.email,
        passwordHash,
        fullName: dto.fullName,
        role: dto.role ?? UserRole.USER,
      }),
    )
  }

  async update(id: number, dto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id)
    if (dto.fullName) user.fullName = dto.fullName
    if (dto.role) user.role = dto.role
    if (dto.password) user.passwordHash = await bcrypt.hash(dto.password, 10)
    return this.repo.save(user)
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id)
    await this.repo.remove(user)
  }
}
