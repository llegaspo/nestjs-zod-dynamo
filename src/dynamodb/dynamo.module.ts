import { Module } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { ConfigService } from '@nestjs/config';
import { DynamoTableService } from './dynamo-table.service';
import { DYNAMO_DB, DYNAMO_DB_CLIENT } from './dynamo.tokens';

@Module({
  providers: [
    {
      provide: DYNAMO_DB_CLIENT,
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return new DynamoDBClient({
          region: configService.get<string>('AWS_REGION'),
          endpoint: configService.get<string>('DYNAMODB_ENDPOINT'),
          credentials: {
            accessKeyId:
              configService.get<string>('AWS_ACCESS_KEY_ID') ?? 'local',
            secretAccessKey:
              configService.get<string>('AWS_SECRET_ACCESS_KEY') ?? 'local',
          },
        });
      },
    },
    {
      provide: DYNAMO_DB,
      inject: [DYNAMO_DB_CLIENT],
      useFactory: (client: DynamoDBClient) => {
        return DynamoDBDocumentClient.from(client, {
          marshallOptions: {
            removeUndefinedValues: true,
          },
        });
      },
    },
    DynamoTableService,
  ],
  exports: [DYNAMO_DB, DynamoTableService],
})
export class DynamoDBModule {}
