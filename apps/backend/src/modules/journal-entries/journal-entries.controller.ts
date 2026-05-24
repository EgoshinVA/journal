import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common'
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger'
import { CurrentUser } from '@/common/decorators/current-user.decorator'
import { User } from '@/database/entities'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import {
  CreateJournalEntryDto,
  JournalEntryFiltersDto,
  UpdateJournalEntryDto,
} from './dto/journal-entry.dto'
import { JournalEntriesService } from './journal-entries.service'

@ApiTags('Journal Entries')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('journal-entries')
export class JournalEntriesController {
  constructor(private readonly service: JournalEntriesService) {}

  @Get()
  @ApiOperation({ summary: 'Список записей журнала с фильтрами и пагинацией' })
  findAll(@Query() filters: JournalEntryFiltersDto) {
    return this.service.findAll(filters)
  }

  @Get(':id')
  @ApiOperation({ summary: 'Запись журнала по ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id)
  }

  @Post()
  @ApiOperation({ summary: 'Создать запись журнала' })
  create(@Body() dto: CreateJournalEntryDto, @CurrentUser() user: User) {
    return this.service.create(dto, user)
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить запись журнала (только свою, admin — любую)' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateJournalEntryDto,
    @CurrentUser() user: User,
  ) {
    return this.service.update(id, dto, user)
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Удалить запись журнала (только свою, admin — любую)' })
  remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: User) {
    return this.service.remove(id, user)
  }
}
