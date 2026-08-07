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
import type { CreateOutputBuildingDto } from './dto/create-building.dto';
import { BuildingDetails } from './entities/building-details.entity';
import { tableName } from 'src/dynamodb/dynamo-table.service';

type BuildingRecord = CreateOutputBuildingDto & {
  pk: string;
  sk: string;
};

const BUILDING_PK_PREFIX = 'BUILDING#';
const BUILDING_PROFILE_SK = 'BUILDING#PROFILE';

@Injectable()
export class BuildingRepository {
  constructor(
    @Inject(DYNAMO_DB)
    private readonly db: DynamoDBDocumentClient,
    private readonly tables: DynamoTableService,
  ) {}

  private toPk(buildingId: string): string {
    return buildingId.startsWith(BUILDING_PK_PREFIX)
      ? buildingId
      : `${BUILDING_PK_PREFIX}${buildingId}`;
  }

  private fromPk(pk: string): string {
    return pk.startsWith(BUILDING_PK_PREFIX)
      ? pk.slice(BUILDING_PK_PREFIX.length)
      : pk;
  }

  private toPersistence(input: BuildingDetails): BuildingRecord {
    const buildingId = this.fromPk(
      input.getBuildingId() ?? Date.now().toString(),
    );

    return {
      pk: this.toPk(buildingId),
      sk: BUILDING_PROFILE_SK,
      buildingId,
      buildingName: input.getBuildingName(),
      buildingNameLowercase: input.getBuildingNameLowercase(),
      operator: input.getOperator(),
      operatorId: input.getOperatorId(),
      leaseType: input.getLeaseType(),
      address: input.getAddress(),
      addressLowercase: input.getAddressLowercase(),
      location: input.getLocation(),
      lat: input.getLat(),
      long: input.getLong(),
      amenities: input.getAmenities(),
      availableFrom: input.getAvailableFrom(),
      numOfDesksFrom: input.getNumOfDesksFrom(),
      numOfDesksTo: input.getNumOfDesksTo(),
      sizeFrom: input.getSizeFrom(),
      sizeTo: input.getSizeTo(),
      numOfSpaces: input.getNumOfSpaces(),
      transportation: input.getTransportation(),
      brochureUrl: input.getBrochureUrl(),
      websiteUrl: input.getWebsiteUrl(),
      overview: input.getOverview(),
      source: input.getSource(),
      externalId: input.getExternalId(),
      status: input.getStatus(),
      calculatedPricePerFtFrom: input.getCalculatedPricePerFtFrom(),
      calculatedPricePerFtTo: input.getCalculatedPricePerFtTo(),
      calculatedPricePerDeskFrom: input.getCalculatedPricePerDeskFrom(),
      calculatedPricePerDeskTo: input.getCalculatedPricePerDeskTo(),
      calculatedPricePerMonthFrom: input.getCalculatedPricePerMonthFrom(),
      calculatedPricePerMonthTo: input.getCalculatedPricePerMonthTo(),
      searchString: input.getSearchString(),
      amenitiesString: input.getAmenitiesString(),
      numOfKitchens: input.getNumOfKitchens(),
      numOfMeetingRooms: input.getNumOfMeetingRooms(),
      numOfBreakoutSpaces: input.getNumOfBreakoutSpaces(),
      floorplans: input.getFloorplans(),
      preferredSpace: input.getPreferredSpace(),
      thumbnailImageId: input.getThumbnailImageId(),
      generateReportMapStatus: input.getGenerateReportMapStatus(),
      generatedReportMapBucketName: input.getGeneratedReportMapBucketName(),
      generatedReportMapS3Key: input.getGeneratedReportMapS3Key(),
      generatedReportMapMimeType: input.getGeneratedReportMapMimeType(),
      createdBy: input.getCreatedBy(),
      updatedBy: input.getUpdatedBy(),
      created: input.getCreated(),
      updated: input.getUpdated(),
      buildingSpace: input.getBuildingSpace(),
      buildingImage: input.getBuildingImage(),
    };
  }

  private toDomain(raw: BuildingRecord): BuildingDetails {
    return BuildingDetails.reconstitute({
      buildingId: this.fromPk(raw.buildingId ?? raw.pk),
      buildingName: raw.buildingName,
      buildingNameLowercase: raw.buildingNameLowercase,
      operator: raw.operator,
      operatorId: raw.operatorId,
      leaseType: raw.leaseType,
      address: raw.address,
      addressLowercase: raw.addressLowercase,
      location: raw.location,
      lat: raw.lat,
      long: raw.long,
      amenities: raw.amenities,
      availableFrom: raw.availableFrom,
      numOfDesksFrom: raw.numOfDesksFrom,
      numOfDesksTo: raw.numOfDesksTo,
      sizeFrom: raw.sizeFrom,
      sizeTo: raw.sizeTo,
      numOfSpaces: raw.numOfSpaces,
      transportation: raw.transportation,
      brochureUrl: raw.brochureUrl,
      websiteUrl: raw.websiteUrl,
      overview: raw.overview,
      source: raw.source,
      externalId: raw.externalId,
      status: raw.status,
      calculatedPricePerFtFrom: raw.calculatedPricePerFtFrom,
      calculatedPricePerFtTo: raw.calculatedPricePerFtTo,
      calculatedPricePerDeskFrom: raw.calculatedPricePerDeskFrom,
      calculatedPricePerDeskTo: raw.calculatedPricePerDeskTo,
      calculatedPricePerMonthFrom: raw.calculatedPricePerMonthFrom,
      calculatedPricePerMonthTo: raw.calculatedPricePerMonthTo,
      searchString: raw.searchString,
      amenitiesString: raw.amenitiesString,
      numOfKitchens: raw.numOfKitchens,
      numOfMeetingRooms: raw.numOfMeetingRooms,
      numOfBreakoutSpaces: raw.numOfBreakoutSpaces,
      floorplans: raw.floorplans,
      preferredSpace: raw.preferredSpace,
      thumbnailImageId: raw.thumbnailImageId,
      generateReportMapStatus: raw.generateReportMapStatus,
      generatedReportMapBucketName: raw.generatedReportMapBucketName,
      generatedReportMapS3Key: raw.generatedReportMapS3Key,
      generatedReportMapMimeType: raw.generatedReportMapMimeType,
      createdBy: raw.createdBy,
      updatedBy: raw.updatedBy,
      created: raw.created,
      updated: raw.updated,
      buildingSpace: raw.buildingSpace,
      buildingImage: raw.buildingImage,
    });
  }

  async save(input: BuildingDetails): Promise<BuildingDetails> {
    await this.tables.ensureTable();

    const buildingId = input.getBuildingId();
    const buildingItem = this.toPersistence(input);

    if (buildingId) {
      const res = await this.db.send(
        new UpdateCommand({
          TableName: tableName,
          Key: {
            pk: this.toPk(buildingId),
            sk: BUILDING_PROFILE_SK,
          },
          UpdateExpression:
            'SET #buildingId = :buildingId, #buildingName = :buildingName, #buildingNameLowercase = :buildingNameLowercase, #operator = :operator, #operatorId = :operatorId, #leaseType = :leaseType, #address = :address, #addressLowercase = :addressLowercase, #location = :location, #lat = :lat, #long = :long, #amenities = :amenities, #availableFrom = :availableFrom, #numOfDesksFrom = :numOfDesksFrom, #numOfDesksTo = :numOfDesksTo, #sizeFrom = :sizeFrom, #sizeTo = :sizeTo, #numOfSpaces = :numOfSpaces, #transportation = :transportation, #brochureUrl = :brochureUrl, #websiteUrl = :websiteUrl, #overview = :overview, #source = :source, #externalId = :externalId, #status = :status, #calculatedPricePerFtFrom = :calculatedPricePerFtFrom, #calculatedPricePerFtTo = :calculatedPricePerFtTo, #calculatedPricePerDeskFrom = :calculatedPricePerDeskFrom, #calculatedPricePerDeskTo = :calculatedPricePerDeskTo, #calculatedPricePerMonthFrom = :calculatedPricePerMonthFrom, #calculatedPricePerMonthTo = :calculatedPricePerMonthTo, #searchString = :searchString, #amenitiesString = :amenitiesString, #numOfKitchens = :numOfKitchens, #numOfMeetingRooms = :numOfMeetingRooms, #numOfBreakoutSpaces = :numOfBreakoutSpaces, #floorplans = :floorplans, #preferredSpace = :preferredSpace, #thumbnailImageId = :thumbnailImageId, #generateReportMapStatus = :generateReportMapStatus, #generatedReportMapBucketName = :generatedReportMapBucketName, #generatedReportMapS3Key = :generatedReportMapS3Key, #generatedReportMapMimeType = :generatedReportMapMimeType, #createdBy = :createdBy, #updatedBy = :updatedBy, #created = :created, #updated = :updated, #buildingSpace = :buildingSpace, #buildingImage = :buildingImage',
          ExpressionAttributeNames: {
            '#buildingId': 'buildingId',
            '#buildingName': 'buildingName',
            '#buildingNameLowercase': 'buildingNameLowercase',
            '#operator': 'operator',
            '#operatorId': 'operatorId',
            '#leaseType': 'leaseType',
            '#address': 'address',
            '#addressLowercase': 'addressLowercase',
            '#location': 'location',
            '#lat': 'lat',
            '#long': 'long',
            '#amenities': 'amenities',
            '#availableFrom': 'availableFrom',
            '#numOfDesksFrom': 'numOfDesksFrom',
            '#numOfDesksTo': 'numOfDesksTo',
            '#sizeFrom': 'sizeFrom',
            '#sizeTo': 'sizeTo',
            '#numOfSpaces': 'numOfSpaces',
            '#transportation': 'transportation',
            '#brochureUrl': 'brochureUrl',
            '#websiteUrl': 'websiteUrl',
            '#overview': 'overview',
            '#source': 'source',
            '#externalId': 'externalId',
            '#status': 'status',
            '#calculatedPricePerFtFrom': 'calculatedPricePerFtFrom',
            '#calculatedPricePerFtTo': 'calculatedPricePerFtTo',
            '#calculatedPricePerDeskFrom': 'calculatedPricePerDeskFrom',
            '#calculatedPricePerDeskTo': 'calculatedPricePerDeskTo',
            '#calculatedPricePerMonthFrom': 'calculatedPricePerMonthFrom',
            '#calculatedPricePerMonthTo': 'calculatedPricePerMonthTo',
            '#searchString': 'searchString',
            '#amenitiesString': 'amenitiesString',
            '#numOfKitchens': 'numOfKitchens',
            '#numOfMeetingRooms': 'numOfMeetingRooms',
            '#numOfBreakoutSpaces': 'numOfBreakoutSpaces',
            '#floorplans': 'floorplans',
            '#preferredSpace': 'preferredSpace',
            '#thumbnailImageId': 'thumbnailImageId',
            '#generateReportMapStatus': 'generateReportMapStatus',
            '#generatedReportMapBucketName': 'generatedReportMapBucketName',
            '#generatedReportMapS3Key': 'generatedReportMapS3Key',
            '#generatedReportMapMimeType': 'generatedReportMapMimeType',
            '#createdBy': 'createdBy',
            '#updatedBy': 'updatedBy',
            '#created': 'created',
            '#updated': 'updated',
            '#buildingSpace': 'buildingSpace',
            '#buildingImage': 'buildingImage',
          },
          ExpressionAttributeValues: {
            ':buildingId': buildingItem.buildingId,
            ':buildingName': buildingItem.buildingName,
            ':buildingNameLowercase': buildingItem.buildingNameLowercase,
            ':operator': buildingItem.operator,
            ':operatorId': buildingItem.operatorId,
            ':leaseType': buildingItem.leaseType,
            ':address': buildingItem.address,
            ':addressLowercase': buildingItem.addressLowercase,
            ':location': buildingItem.location,
            ':lat': buildingItem.lat,
            ':long': buildingItem.long,
            ':amenities': buildingItem.amenities,
            ':availableFrom': buildingItem.availableFrom,
            ':numOfDesksFrom': buildingItem.numOfDesksFrom,
            ':numOfDesksTo': buildingItem.numOfDesksTo,
            ':sizeFrom': buildingItem.sizeFrom,
            ':sizeTo': buildingItem.sizeTo,
            ':numOfSpaces': buildingItem.numOfSpaces,
            ':transportation': buildingItem.transportation,
            ':brochureUrl': buildingItem.brochureUrl,
            ':websiteUrl': buildingItem.websiteUrl,
            ':overview': buildingItem.overview,
            ':source': buildingItem.source,
            ':externalId': buildingItem.externalId,
            ':status': buildingItem.status,
            ':calculatedPricePerFtFrom': buildingItem.calculatedPricePerFtFrom,
            ':calculatedPricePerFtTo': buildingItem.calculatedPricePerFtTo,
            ':calculatedPricePerDeskFrom':
              buildingItem.calculatedPricePerDeskFrom,
            ':calculatedPricePerDeskTo': buildingItem.calculatedPricePerDeskTo,
            ':calculatedPricePerMonthFrom':
              buildingItem.calculatedPricePerMonthFrom,
            ':calculatedPricePerMonthTo':
              buildingItem.calculatedPricePerMonthTo,
            ':searchString': buildingItem.searchString,
            ':amenitiesString': buildingItem.amenitiesString,
            ':numOfKitchens': buildingItem.numOfKitchens,
            ':numOfMeetingRooms': buildingItem.numOfMeetingRooms,
            ':numOfBreakoutSpaces': buildingItem.numOfBreakoutSpaces,
            ':floorplans': buildingItem.floorplans,
            ':preferredSpace': buildingItem.preferredSpace,
            ':thumbnailImageId': buildingItem.thumbnailImageId,
            ':generateReportMapStatus': buildingItem.generateReportMapStatus,
            ':generatedReportMapBucketName':
              buildingItem.generatedReportMapBucketName,
            ':generatedReportMapS3Key': buildingItem.generatedReportMapS3Key,
            ':generatedReportMapMimeType':
              buildingItem.generatedReportMapMimeType,
            ':createdBy': buildingItem.createdBy,
            ':updatedBy': buildingItem.updatedBy,
            ':created': buildingItem.created,
            ':updated': buildingItem.updated,
            ':buildingSpace': buildingItem.buildingSpace,
            ':buildingImage': buildingItem.buildingImage,
          },
          ReturnValues: 'ALL_NEW',
        }),
      );

      return this.toDomain(res.Attributes as BuildingRecord);
    } else {
      await this.db.send(
        new PutCommand({
          TableName: tableName,
          Item: buildingItem,
          ConditionExpression: 'attribute_not_exists(pk)',
        }),
      );
      return this.toDomain(buildingItem);
    }
  }

  async findById(buildingId: string): Promise<BuildingDetails | null> {
    await this.tables.ensureTable();

    const fetchedBuilding = await this.db.send(
      new GetCommand({
        TableName: tableName,
        Key: {
          pk: this.toPk(buildingId),
          sk: BUILDING_PROFILE_SK,
        },
      }),
    );

    if (!fetchedBuilding.Item) return null;
    return this.toDomain(fetchedBuilding.Item as BuildingRecord);
  }

  async findAll(): Promise<BuildingDetails[]> {
    await this.tables.ensureTable();

    const fetchedBuildings = await this.db.send(
      new ScanCommand({
        TableName: tableName,
        FilterExpression: 'begins_with(#pk, :pkPrefix) AND #sk = :sk',
        ExpressionAttributeNames: {
          '#pk': 'pk',
          '#sk': 'sk',
        },
        ExpressionAttributeValues: {
          ':pkPrefix': BUILDING_PK_PREFIX,
          ':sk': BUILDING_PROFILE_SK,
        },
      }),
    );

    return (fetchedBuildings.Items ?? []).map((building) =>
      this.toDomain(building as BuildingRecord),
    );
  }

  async deleteById(buildingId: string) {
    await this.tables.ensureTable();

    await this.db.send(
      new DeleteCommand({
        TableName: tableName,
        Key: {
          pk: this.toPk(buildingId),
          sk: BUILDING_PROFILE_SK,
        },
      }),
    );
  }
}
