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
import { tableName } from 'src/dynamodb/dynamo-table.service';

export const USER_PK_PREFIX = 'USER#';
export const USER_PROFILE_SK = 'USER#PROFILE';

@Injectable()
export class UserRepository {
  constructor(
    @Inject(DYNAMO_DB)
    private readonly db: DynamoDBDocumentClient,
    private readonly tables: DynamoTableService,
  ) {}

  private toPk(userId: string): string {
    return userId.startsWith(USER_PK_PREFIX)
      ? userId
      : `${USER_PK_PREFIX}${userId}`;
  }

  private toPersistence(input: User): CreateOutputUser {
    const userId = input.getUserId() ?? Date.now().toString();

    return {
      pk: this.toPk(userId),
      sk: USER_PROFILE_SK,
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
    await this.tables.ensureTable();

    const userId = input.getUserId();
    const userItem = this.toPersistence(input);

    if (userId) {
      const res = await this.db.send(
        new UpdateCommand({
          TableName: tableName,
          Key: {
            pk: this.toPk(userId),
            sk: USER_PROFILE_SK,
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
          TableName: tableName,
          Item: userItem,
          ConditionExpression: 'attribute_not_exists(pk)',
        }),
      );
      return this.toDomain(userItem);
    }
  }

  async findById(userId: string): Promise<User | null> {
    await this.tables.ensureTable();

    const fetchedUser = await this.db.send(
      new GetCommand({
        TableName: tableName,
        Key: {
          pk: this.toPk(userId),
          sk: USER_PROFILE_SK,
        },
      }),
    );
    if (!fetchedUser.Item) return null;
    return this.toDomain(fetchedUser.Item as CreateOutputUser);
  }
  async findAll(): Promise<User[]> {
    await this.tables.ensureTable();

    const fetchedUsers = await this.db.send(
      new ScanCommand({
        TableName: tableName,
        FilterExpression: 'begins_with(#pk, :pkPrefix) AND #sk = :sk',
        ExpressionAttributeNames: {
          '#pk': 'pk',
          '#sk': 'sk',
        },
        ExpressionAttributeValues: {
          ':pkPrefix': USER_PK_PREFIX,
          ':sk': USER_PROFILE_SK,
        },
      }),
    );

    return (fetchedUsers.Items ?? []).map((user) =>
      this.toDomain(user as CreateOutputUser),
    );
  }

  async deleteById(userId: string) {
    await this.tables.ensureTable();

    await this.db.send(
      new DeleteCommand({
        TableName: tableName,
        Key: {
          pk: this.toPk(userId),
          sk: USER_PROFILE_SK,
        },
      }),
    );
  }
}
