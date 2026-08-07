import { Module } from '@nestjs/common';
import { BuildingsService } from './buildings.service';
import { BuildingsController } from './buildings.controller';
import { BuildingRepository } from './buildings.repository';
import { DynamoDBModule } from 'src/dynamodb/dynamo.module';

@Module({
  imports: [DynamoDBModule],
  controllers: [BuildingsController],
  providers: [BuildingsService, BuildingRepository],
})
export class BuildingsModule {}
