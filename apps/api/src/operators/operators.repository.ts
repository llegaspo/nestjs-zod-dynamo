import { Inject, Injectable } from '@nestjs/common';
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';
import { DYNAMO_DB } from 'src/dynamodb/dynamo.tokens';
import { DynamoTableService } from 'src/dynamodb/dynamo-table.service';
import { Operator } from './entities/operator.entity';
import type { CreateOutputOperatorType } from './dto/create-operator.dto';
import { tableName } from 'src/dynamodb/dynamo-table.service';

type OperatorRecord = CreateOutputOperatorType & {
  pk: string;
  sk: string;
};

const OPERATOR_PK_PREFIX = 'OPERATOR#';
const OPERATOR_PROFILE_SK = 'OPERATOR#PROFILE';

@Injectable()
export class OperatorRepository {
  constructor(
    @Inject(DYNAMO_DB)
    private readonly db: DynamoDBDocumentClient,
    private readonly tables: DynamoTableService,
  ) {}

  private toPk(operatorId: string): string {
    return operatorId.startsWith(OPERATOR_PK_PREFIX)
      ? operatorId
      : `${OPERATOR_PK_PREFIX}${operatorId}`;
  }

  private fromPk(pk: string): string {
    return pk.startsWith(OPERATOR_PK_PREFIX)
      ? pk.slice(OPERATOR_PK_PREFIX.length)
      : pk;
  }

  private toPersistence(input: Operator): OperatorRecord {
    const operatorId = this.fromPk(
      input.getOperatorId() ?? Date.now().toString(),
    );

    return {
      pk: this.toPk(operatorId),
      sk: OPERATOR_PROFILE_SK,
      operatorId,
      name: input.getName(),
      searchString: input.getSearchString(),
      leaseType: input.getLeaseType(),
      source: input.getSource(),
      logoBucket: input.getLogoBucket(),
      logoS3Key: input.getLogoS3Key(),
      logoMimeType: input.getLogoMimeType(),
      logoExtUrl: input.getLogoExtUrl(),
      version: input.getVersion(),
      fundingRound: input.getFundingRound(),
      sectorType: input.getSectorType(),
      growthProfile: input.getGrowthProfile(),
      createdBy: input.getCreatedBy(),
      updatedBy: input.getUpdatedBy(),
      managedBuildings: input.getManagedBuildings(),
    };
  }

  private toDomain(raw: OperatorRecord): Operator {
    return Operator.reconstitute({
      operatorId: this.fromPk(raw.operatorId ?? raw.pk),
      name: raw.name,
      searchString: raw.searchString,
      leaseType: raw.leaseType,
      source: raw.source,
      logoBucket: raw.logoBucket,
      logoS3Key: raw.logoS3Key,
      logoMimeType: raw.logoMimeType,
      logoExtUrl: raw.logoExtUrl,
      version: raw.version,
      fundingRound: raw.fundingRound,
      sectorType: raw.sectorType,
      growthProfile: raw.growthProfile,
      createdBy: raw.createdBy,
      updatedBy: raw.updatedBy,
      managedBuildings: raw.managedBuildings,
    });
  }

  async save(input: Operator): Promise<Operator> {
    await this.tables.ensureTable();

    const operatorId = input.getOperatorId();
    const operatorItem = this.toPersistence(input);

    if (operatorId) {
      const res = await this.db.send(
        new UpdateCommand({
          TableName: tableName,
          Key: {
            pk: this.toPk(operatorId),
            sk: OPERATOR_PROFILE_SK,
          },
          UpdateExpression:
            'SET #operatorId = :operatorId, #name = :name, #searchString = :searchString, #leaseType = :leaseType, #source = :source, #logoBucket = :logoBucket, #logoS3Key = :logoS3Key, #logoMimeType = :logoMimeType, #logoExtUrl = :logoExtUrl, #version = :version, #fundingRound = :fundingRound, #sectorType = :sectorType, #growthProfile = :growthProfile, #createdBy = :createdBy, #updatedBy = :updatedBy, #managedBuildings = :managedBuildings',
          ExpressionAttributeNames: {
            '#operatorId': 'operatorId',
            '#name': 'name',
            '#searchString': 'searchString',
            '#leaseType': 'leaseType',
            '#source': 'source',
            '#logoBucket': 'logoBucket',
            '#logoS3Key': 'logoS3Key',
            '#logoMimeType': 'logoMimeType',
            '#logoExtUrl': 'logoExtUrl',
            '#version': 'version',
            '#fundingRound': 'fundingRound',
            '#sectorType': 'sectorType',
            '#growthProfile': 'growthProfile',
            '#createdBy': 'createdBy',
            '#updatedBy': 'updatedBy',
            '#managedBuildings': 'managedBuildings',
          },
          ExpressionAttributeValues: {
            ':operatorId': operatorItem.operatorId,
            ':name': operatorItem.name,
            ':searchString': operatorItem.searchString,
            ':leaseType': operatorItem.leaseType,
            ':source': operatorItem.source,
            ':logoBucket': operatorItem.logoBucket,
            ':logoS3Key': operatorItem.logoS3Key,
            ':logoMimeType': operatorItem.logoMimeType,
            ':logoExtUrl': operatorItem.logoExtUrl,
            ':version': operatorItem.version,
            ':fundingRound': operatorItem.fundingRound,
            ':sectorType': operatorItem.sectorType,
            ':growthProfile': operatorItem.growthProfile,
            ':createdBy': operatorItem.createdBy,
            ':updatedBy': operatorItem.updatedBy,
            ':managedBuildings': operatorItem.managedBuildings,
          },
          ReturnValues: 'ALL_NEW',
        }),
      );

      return this.toDomain(res.Attributes as OperatorRecord);
    } else {
      await this.db.send(
        new PutCommand({
          TableName: tableName,
          Item: operatorItem,
          ConditionExpression: 'attribute_not_exists(pk)',
        }),
      );
      return this.toDomain(operatorItem);
    }
  }

  async findById(operatorId: string): Promise<Operator | null> {
    await this.tables.ensureTable();

    const fetchedOperator = await this.db.send(
      new GetCommand({
        TableName: tableName,
        Key: {
          pk: this.toPk(operatorId),
          sk: OPERATOR_PROFILE_SK,
        },
      }),
    );

    if (!fetchedOperator.Item) return null;
    return this.toDomain(fetchedOperator.Item as OperatorRecord);
  }

  async findAll(): Promise<Operator[]> {
    await this.tables.ensureTable();

    const fetchedOperators = await this.db.send(
      new ScanCommand({
        TableName: tableName,
        FilterExpression: 'begins_with(#pk, :pkPrefix) AND #sk = :sk',
        ExpressionAttributeNames: {
          '#pk': 'pk',
          '#sk': 'sk',
        },
        ExpressionAttributeValues: {
          ':pkPrefix': OPERATOR_PK_PREFIX,
          ':sk': OPERATOR_PROFILE_SK,
        },
      }),
    );

    return (fetchedOperators.Items ?? []).map((operator) =>
      this.toDomain(operator as OperatorRecord),
    );
  }

  async deleteById(operatorId: string) {
    await this.tables.ensureTable();

    await this.db.send(
      new DeleteCommand({
        TableName: tableName,
        Key: {
          pk: this.toPk(operatorId),
          sk: OPERATOR_PROFILE_SK,
        },
      }),
    );
  }
}
