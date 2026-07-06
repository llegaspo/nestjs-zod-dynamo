import { Module } from '@nestjs/common';
import { OperatorsService } from './operators.service';
import { OperatorsController } from './operators.controller';
import { OperatorRepository } from './operators.repository';
import { DynamoDBModule } from 'src/dynamodb/dynamo.module';

@Module({
  imports: [DynamoDBModule],
  controllers: [OperatorsController],
  providers: [OperatorsService, OperatorRepository],
})
export class OperatorsModule {}
