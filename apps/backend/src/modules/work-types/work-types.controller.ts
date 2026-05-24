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
import { CreateWorkTypeDto } from './dto/work-type.dto'
import { WorkTypesService } from './work-types.service'

@ApiTags('Work Types')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('work-types')
export class WorkTypesController {
  constructor(private readonly service: WorkTypesService) {}

  @Get()
  @ApiOperation({ summary: 'Список видов работ' })
  findAll() {
    return this.service.findAll()
  }

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Создать вид работ [admin]' })
  create(@Body() dto: CreateWorkTypeDto) {
    return this.service.create(dto)
  }

  @Put(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Обновить вид работ [admin]' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateWorkTypeDto) {
    return this.service.update(id, dto)
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Удалить вид работ [admin]' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id)
  }
}
