import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import {
  IsDateString,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsIn,
  Min,
} from 'class-validator'
import { PaginationDto } from '@/common/dto/pagination.dto'

export class CreateJournalEntryDto {
  @ApiProperty({ example: '2024-05-20' })
  @IsDateString()
  workDate: string

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  workTypeId: number

  @ApiProperty({ example: 24.5 })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  volume: number

  @ApiProperty({ example: 2 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  unitId: number

  @ApiProperty({ example: 3 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  foremanId: number

  @ApiPropertyOptional({ example: 'Секция А, этаж 3' })
  @IsOptional()
  @IsString()
  notes?: string
}

export class UpdateJournalEntryDto {
  @ApiPropertyOptional({ example: '2024-05-21' })
  @IsOptional()
  @IsDateString()
  workDate?: string

  @ApiPropertyOptional({ example: 2 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  workTypeId?: number

  @ApiPropertyOptional({ example: 12.0 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  volume?: number

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  unitId?: number

  @ApiPropertyOptional({ example: 4 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  foremanId?: number

  @ApiPropertyOptional({ example: 'Секция Б' })
  @IsOptional()
  @IsString()
  notes?: string
}

export class JournalEntryFiltersDto extends PaginationDto {
  @ApiPropertyOptional({ example: '2024-01-01' })
  @IsOptional()
  @IsDateString()
  dateFrom?: string

  @ApiPropertyOptional({ example: '2024-12-31' })
  @IsOptional()
  @IsDateString()
  dateTo?: string

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  workTypeId?: number

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  foremanId?: number

  @ApiPropertyOptional({ enum: ['workDate', 'createdAt'], default: 'workDate' })
  @IsOptional()
  @IsIn(['workDate', 'createdAt'])
  sortBy?: 'workDate' | 'createdAt' = 'workDate'

  @ApiPropertyOptional({ enum: ['ASC', 'DESC'], default: 'DESC' })
  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  sortOrder?: 'ASC' | 'DESC' = 'DESC'
}
