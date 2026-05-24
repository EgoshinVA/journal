import { ApiProperty } from '@nestjs/swagger'
import { IsString, MinLength } from 'class-validator'

export class CreateUnitDto {
  @ApiProperty({ example: 'м³' })
  @IsString()
  @MinLength(1)
  name: string
}
