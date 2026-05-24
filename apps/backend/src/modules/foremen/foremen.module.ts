import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Foreman } from '@/database/entities'
import { ForemenController } from './foremen.controller'
import { ForemenService } from './foremen.service'

@Module({
  imports: [TypeOrmModule.forFeature([Foreman])],
  controllers: [ForemenController],
  providers: [ForemenService],
  exports: [ForemenService],
})
export class ForemenModule {}
