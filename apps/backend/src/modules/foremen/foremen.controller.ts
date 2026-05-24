import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common'
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger'
import { Roles } from '@/common/decorators/roles.decorator'
import { RolesGuard } from '@/common/guards/roles.guard'
import { UserRole } from '@/database/entities'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { CreateForemanDto } from './dto/foreman.dto'
import { ForemenService } from './foremen.service'

@ApiTags('Foremen')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('foremen')
export class ForemenController {
  constructor(private readonly service: ForemenService) {}

  @Get()
  @ApiOperation({ summary: 'Список бригадиров' })
  findAll() {
    return this.service.findAll()
  }

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Добавить бригадира [admin]' })
  create(@Body() dto: CreateForemanDto) {
    return this.service.create(dto)
  }

  @Put(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Обновить бригадира [admin]' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateForemanDto) {
    return this.service.update(id, dto)
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Удалить бригадира [admin]' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id)
  }
}
