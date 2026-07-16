import { Inject, Injectable } from '@nestjs/common';
import {
  CreateTableCommand,
  DescribeTableCommand,
  DynamoDBClient,
  waitUntilTableExists,
} from '@aws-sdk/client-dynamodb';
import { DYNAMO_DB_CLIENT } from './dynamo.tokens';

export const tableName = 'Building_Managment';

@Injectable()
export class DynamoTableService {
  private tableName: string;
  constructor(
    @Inject(DYNAMO_DB_CLIENT)
    private readonly db: DynamoDBClient,
  ) {
    this.tableName = tableName;
  }

  async ensureTable(): Promise<void> {
    const tableExists = await this.tableExists(this.tableName);
    if (tableExists) {
      return;
    }
    console.log(this.tableName);

    await this.db.send(
      new CreateTableCommand({
        TableName: this.tableName,
        BillingMode: 'PAY_PER_REQUEST',
        AttributeDefinitions: [
          {
            AttributeName: 'pk',
            AttributeType: 'S',
          },
          {
            AttributeName: 'sk',
            AttributeType: 'S',
          },
        ],
        KeySchema: [
          {
            AttributeName: 'pk',
            KeyType: 'HASH',
          },
          {
            AttributeName: 'sk',
            KeyType: 'RANGE',
          },
        ],
      }),
    );

    await waitUntilTableExists(
      {
        client: this.db,
        minDelay: 1,
        maxDelay: 2,
        maxWaitTime: 10,
      },
      {
        TableName: this.tableName,
      },
    );
  }

  private async tableExists(tableName: string): Promise<boolean> {
    try {
      await this.db.send(
        new DescribeTableCommand({
          TableName: tableName,
        }),
      );
      return true;
    } catch (error) {
      if (this.isAwsError(error, 'ResourceNotFoundException')) {
        return false;
      }

      throw error;
    }
  }

  private isAwsError(error: unknown, name: string): boolean {
    return error instanceof Error && error.name === name;
  }
}
