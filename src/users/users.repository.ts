import { Inject, Injectable } from '@nestjs/common';
import {
  DynamoDBDocumentClient,
  PutCommand,
  GetCommand,
  ScanCommand,
  UpdateCommand,
  DeleteCommand,
} from '@aws-sdk/lib-dynamodb';
import { DYNAMO_DB } from 'src/dynamodb/dynamo.tokens';
import { DynamoTableService } from 'src/dynamodb/dynamo-table.service';
import { User } from './entities/user.entity';
import { CreateOutputUser } from './dto/create-user.dto';

@Injectable()
export class UserRepository {
  private readonly tableName: string;

  constructor(
    @Inject(DYNAMO_DB)
    private readonly db: DynamoDBDocumentClient,
    private readonly tables: DynamoTableService,
  ) {
    this.tableName = 'USER';
  }

  private toPersistence(input: User): CreateOutputUser {
    return {
      pk: input.getUserId() ?? Date.now().toString(),
      sk: 'PROFILE',
      userRole: input.getUserRole(),
      email: input.getEmal(),
      firstName: input.getFirsName(),
      lastName: input.getLastName(),
      data: input.getUserData(),
    };
  }

  private toDomain(raw: CreateOutputUser): User {
    return User.reconstitute({
      userId: raw.pk,
      email: raw.email,
      firstName: raw.firstName,
      lastName: raw.lastName,
      userRole: raw.userRole,
      data: raw.data,
    });
  }

  async save(input: User): Promise<User> {
    await this.tables.ensureTable(this.tableName);

    const userId = input.getUserId();
    const userItem = this.toPersistence(input);

    if (userId) {
      const res = await this.db.send(
        new UpdateCommand({
          TableName: this.tableName,
          Key: {
            pk: userId,
            sk: 'PROFILE',
          },
          UpdateExpression:
            'SET userRole = :userRole, email = :email, firstName = :firstName, lastName = :lastName, #data = :data',
          ExpressionAttributeNames: {
            '#data': 'data',
          },
          ExpressionAttributeValues: {
            ':userRole': userItem.userRole,
            ':email': userItem.email,
            ':firstName': userItem.firstName,
            ':lastName': userItem.lastName,
            ':data': userItem.data,
          },
          ReturnValues: 'ALL_NEW',
        }),
      );

      return this.toDomain(res.Attributes as CreateOutputUser);
    } else {
      await this.db.send(
        new PutCommand({
          TableName: this.tableName,
          Item: userItem,
          ConditionExpression: 'attribute_not_exists(pk)',
        }),
      );
      return this.toDomain(userItem);
    }
  }

  async findById(userId: string): Promise<User | null> {
    await this.tables.ensureTable(this.tableName);

    const fetchedUser = await this.db.send(
      new GetCommand({
        TableName: this.tableName,
        Key: {
          pk: userId,
          sk: 'PROFILE',
        },
      }),
    );
    if (!fetchedUser.Item) return null;
    return this.toDomain(fetchedUser.Item as CreateOutputUser);
  }
  async findAll(): Promise<User[]> {
    await this.tables.ensureTable(this.tableName);

    const fetchedUsers = await this.db.send(
      new ScanCommand({
        TableName: this.tableName,
        FilterExpression: 'sk = :sk',
        ExpressionAttributeValues: {
          ':sk': 'PROFILE',
        },
      }),
    );

    return (fetchedUsers.Items ?? []).map((user) =>
      this.toDomain(user as CreateOutputUser),
    );
  }

  async deleteById(userId: string) {
    await this.tables.ensureTable(this.tableName);

    await this.db.send(
      new DeleteCommand({
        TableName: this.tableName,
        Key: {
          pk: userId,
          sk: 'PROFILE',
        },
      }),
    );
  }
}
