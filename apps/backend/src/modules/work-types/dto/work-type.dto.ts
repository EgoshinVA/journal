import { ApiProperty } from '@nestjs/swagger'
import { IsString, MinLength } from 'class-validator'

export class CreateWorkTypeDto {
  @ApiProperty({ example: 'Кладка перегородок' })
  @IsString()
  @MinLength(2)
  name: string
}
