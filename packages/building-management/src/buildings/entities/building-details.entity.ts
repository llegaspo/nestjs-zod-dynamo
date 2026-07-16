import type {
  BuildingLeaseType,
  BuildingSource,
  BuildingStatus,
} from 'zod-models/constants/building.enum';
import type { ImageSource } from 'zod-models/constants/image.enum';
import type {
  BuildingSpacePlacement,
  OpportunitySharedAmenity,
} from 'zod-models/constants/opportunity.enum';

export type BuildingTransportation = Record<string, unknown>;
export type BuildingPreferredSpace = Record<string, unknown>;
export type GenerateReportMapStatus =
  'PENDING' | 'PROCESSING' | 'GENERATED' | 'MODIFIED' | 'FAILED';

export type BuildingImage = {
  buildingImageId: string;
  buildingId: string;
  bucketName: string;
  key: string;
  mimeType: string;
  url: string;
  source: ImageSource;
  createdBy: string;
  updatedBy: string;
};

export type SpaceImage = {
  spaceImageId: string;
  buildingSpaceId: string;
  buildingId: string;
  bucketName: string;
  key: string;
  mimeType: string;
  url: string;
  type: string;
  source: ImageSource;
  createdBy: string;
  updatedBy: string;
};

export type BuildingSpace = {
  buildingSpaceId: string;
  buildingId: string;
  buildingName: string;
  spaceNumber: string;
  name: string;
  availability: string;
  availableFrom: string;
  termLength: number;
  placement: BuildingSpacePlacement;
  floor: string;
  floorplans: string[];
  pcm: number;
  calculatedPricePerMonth: number;
  sqft: number;
  pricePerFt: number;
  calculatedPricePerFt: number;
  numOfDesks: number;
  pricePerDesk: number;
  calculatedPricePerDesk: number;
  description: string;
  amenities: OpportunitySharedAmenity[];
  source: BuildingSource;
  leaseType: string;
  externalId: string;
  platformId: string;
  spaceLocation: string;
  operatorId: string;
  operator: string;
  address: string;
  lat: number;
  long: number;
  amenitiesString: string;
  numOfKitchens: number;
  numOfMeetingRooms: number;
  numOfBreakoutSpaces: number;
  thumbnailImageId: string;
  createdBy: string;
  updatedBy: string;
  created: string;
  updated: string;
  spaceImage: SpaceImage[];
};

type BuildingDetailsProps = {
  buildingId: string | null;
  buildingName: string;
  buildingNameLowercase: string;
  operator: string;
  operatorId: string;
  leaseType: BuildingLeaseType;
  address: string;
  addressLowercase: string;
  location: string;
  lat: number;
  long: number;
  amenities: OpportunitySharedAmenity[];
  availableFrom: string;
  numOfDesksFrom: number;
  numOfDesksTo: number;
  sizeFrom: number;
  sizeTo: number;
  numOfSpaces: number;
  transportation: BuildingTransportation[];
  brochureUrl: string;
  websiteUrl: string;
  overview: string;
  source: string;
  externalId: string;
  status: BuildingStatus;
  calculatedPricePerFtFrom: number;
  calculatedPricePerFtTo: number;
  calculatedPricePerDeskFrom: number;
  calculatedPricePerDeskTo: number;
  calculatedPricePerMonthFrom: number;
  calculatedPricePerMonthTo: number;
  searchString: string;
  amenitiesString: string;
  numOfKitchens: number;
  numOfMeetingRooms: number;
  numOfBreakoutSpaces: number;
  floorplans: string[];
  preferredSpace: BuildingPreferredSpace[];
  thumbnailImageId: string;
  generateReportMapStatus: GenerateReportMapStatus;
  generatedReportMapBucketName: string;
  generatedReportMapS3Key: string;
  generatedReportMapMimeType: string;
  createdBy: string;
  updatedBy: string;
  created: string;
  updated: string;
  buildingSpace: BuildingSpace[];
  buildingImage: BuildingImage[];
};

export type CreateBuildingDetailsProps = Omit<
  BuildingDetailsProps,
  'buildingId'
>;
export type ReconstituteBuildingDetailsProps = BuildingDetailsProps & {
  buildingId: string;
};
export type UpdateBuildingDetailsProps = Partial<
  Omit<BuildingDetailsProps, 'buildingId'>
>;

export class BuildingDetails {
  private constructor(
    private readonly buildingId: string | null,
    private buildingName: string,
    private buildingNameLowercase: string,
    private operator: string,
    private operatorId: string,
    private leaseType: BuildingLeaseType,
    private address: string,
    private addressLowercase: string,
    private location: string,
    private lat: number,
    private long: number,
    private amenities: OpportunitySharedAmenity[],
    private availableFrom: string,
    private numOfDesksFrom: number,
    private numOfDesksTo: number,
    private sizeFrom: number,
    private sizeTo: number,
    private numOfSpaces: number,
    private transportation: BuildingTransportation[],
    private brochureUrl: string,
    private websiteUrl: string,
    private overview: string,
    private source: string,
    private externalId: string,
    private status: BuildingStatus,
    private calculatedPricePerFtFrom: number,
    private calculatedPricePerFtTo: number,
    private calculatedPricePerDeskFrom: number,
    private calculatedPricePerDeskTo: number,
    private calculatedPricePerMonthFrom: number,
    private calculatedPricePerMonthTo: number,
    private searchString: string,
    private amenitiesString: string,
    private numOfKitchens: number,
    private numOfMeetingRooms: number,
    private numOfBreakoutSpaces: number,
    private floorplans: string[],
    private preferredSpace: BuildingPreferredSpace[],
    private thumbnailImageId: string,
    private generateReportMapStatus: GenerateReportMapStatus,
    private generatedReportMapBucketName: string,
    private generatedReportMapS3Key: string,
    private generatedReportMapMimeType: string,
    private createdBy: string,
    private updatedBy: string,
    private created: string,
    private updated: string,
    private buildingSpace: BuildingSpace[],
    private buildingImage: BuildingImage[],
  ) {}

  static create(props: CreateBuildingDetailsProps): BuildingDetails {
    return new BuildingDetails(
      null,
      props.buildingName,
      props.buildingNameLowercase,
      props.operator,
      props.operatorId,
      props.leaseType,
      props.address,
      props.addressLowercase,
      props.location,
      props.lat,
      props.long,
      props.amenities,
      props.availableFrom,
      props.numOfDesksFrom,
      props.numOfDesksTo,
      props.sizeFrom,
      props.sizeTo,
      props.numOfSpaces,
      props.transportation,
      props.brochureUrl,
      props.websiteUrl,
      props.overview,
      props.source,
      props.externalId,
      props.status,
      props.calculatedPricePerFtFrom,
      props.calculatedPricePerFtTo,
      props.calculatedPricePerDeskFrom,
      props.calculatedPricePerDeskTo,
      props.calculatedPricePerMonthFrom,
      props.calculatedPricePerMonthTo,
      props.searchString,
      props.amenitiesString,
      props.numOfKitchens,
      props.numOfMeetingRooms,
      props.numOfBreakoutSpaces,
      props.floorplans,
      props.preferredSpace,
      props.thumbnailImageId,
      props.generateReportMapStatus,
      props.generatedReportMapBucketName,
      props.generatedReportMapS3Key,
      props.generatedReportMapMimeType,
      props.createdBy,
      props.updatedBy,
      props.created,
      props.updated,
      props.buildingSpace,
      props.buildingImage,
    );
  }

  static reconstitute(
    props: ReconstituteBuildingDetailsProps,
  ): BuildingDetails {
    return new BuildingDetails(
      props.buildingId,
      props.buildingName,
      props.buildingNameLowercase,
      props.operator,
      props.operatorId,
      props.leaseType,
      props.address,
      props.addressLowercase,
      props.location,
      props.lat,
      props.long,
      props.amenities,
      props.availableFrom,
      props.numOfDesksFrom,
      props.numOfDesksTo,
      props.sizeFrom,
      props.sizeTo,
      props.numOfSpaces,
      props.transportation,
      props.brochureUrl,
      props.websiteUrl,
      props.overview,
      props.source,
      props.externalId,
      props.status,
      props.calculatedPricePerFtFrom,
      props.calculatedPricePerFtTo,
      props.calculatedPricePerDeskFrom,
      props.calculatedPricePerDeskTo,
      props.calculatedPricePerMonthFrom,
      props.calculatedPricePerMonthTo,
      props.searchString,
      props.amenitiesString,
      props.numOfKitchens,
      props.numOfMeetingRooms,
      props.numOfBreakoutSpaces,
      props.floorplans,
      props.preferredSpace,
      props.thumbnailImageId,
      props.generateReportMapStatus,
      props.generatedReportMapBucketName,
      props.generatedReportMapS3Key,
      props.generatedReportMapMimeType,
      props.createdBy,
      props.updatedBy,
      props.created,
      props.updated,
      props.buildingSpace,
      props.buildingImage,
    );
  }

  update(props: UpdateBuildingDetailsProps): void {
    if (props.buildingName !== undefined) {
      this.buildingName = props.buildingName;
    }
    if (props.buildingNameLowercase !== undefined) {
      this.buildingNameLowercase = props.buildingNameLowercase;
    }
    if (props.operator !== undefined) {
      this.operator = props.operator;
    }
    if (props.operatorId !== undefined) {
      this.operatorId = props.operatorId;
    }
    if (props.leaseType !== undefined) {
      this.leaseType = props.leaseType;
    }
    if (props.address !== undefined) {
      this.address = props.address;
    }
    if (props.addressLowercase !== undefined) {
      this.addressLowercase = props.addressLowercase;
    }
    if (props.location !== undefined) {
      this.location = props.location;
    }
    if (props.lat !== undefined) {
      this.lat = props.lat;
    }
    if (props.long !== undefined) {
      this.long = props.long;
    }
    if (props.amenities !== undefined) {
      this.amenities = props.amenities;
    }
    if (props.availableFrom !== undefined) {
      this.availableFrom = props.availableFrom;
    }
    if (props.numOfDesksFrom !== undefined) {
      this.numOfDesksFrom = props.numOfDesksFrom;
    }
    if (props.numOfDesksTo !== undefined) {
      this.numOfDesksTo = props.numOfDesksTo;
    }
    if (props.sizeFrom !== undefined) {
      this.sizeFrom = props.sizeFrom;
    }
    if (props.sizeTo !== undefined) {
      this.sizeTo = props.sizeTo;
    }
    if (props.numOfSpaces !== undefined) {
      this.numOfSpaces = props.numOfSpaces;
    }
    if (props.transportation !== undefined) {
      this.transportation = props.transportation;
    }
    if (props.brochureUrl !== undefined) {
      this.brochureUrl = props.brochureUrl;
    }
    if (props.websiteUrl !== undefined) {
      this.websiteUrl = props.websiteUrl;
    }
    if (props.overview !== undefined) {
      this.overview = props.overview;
    }
    if (props.source !== undefined) {
      this.source = props.source;
    }
    if (props.externalId !== undefined) {
      this.externalId = props.externalId;
    }
    if (props.status !== undefined) {
      this.status = props.status;
    }
    if (props.calculatedPricePerFtFrom !== undefined) {
      this.calculatedPricePerFtFrom = props.calculatedPricePerFtFrom;
    }
    if (props.calculatedPricePerFtTo !== undefined) {
      this.calculatedPricePerFtTo = props.calculatedPricePerFtTo;
    }
    if (props.calculatedPricePerDeskFrom !== undefined) {
      this.calculatedPricePerDeskFrom = props.calculatedPricePerDeskFrom;
    }
    if (props.calculatedPricePerDeskTo !== undefined) {
      this.calculatedPricePerDeskTo = props.calculatedPricePerDeskTo;
    }
    if (props.calculatedPricePerMonthFrom !== undefined) {
      this.calculatedPricePerMonthFrom = props.calculatedPricePerMonthFrom;
    }
    if (props.calculatedPricePerMonthTo !== undefined) {
      this.calculatedPricePerMonthTo = props.calculatedPricePerMonthTo;
    }
    if (props.searchString !== undefined) {
      this.searchString = props.searchString;
    }
    if (props.amenitiesString !== undefined) {
      this.amenitiesString = props.amenitiesString;
    }
    if (props.numOfKitchens !== undefined) {
      this.numOfKitchens = props.numOfKitchens;
    }
    if (props.numOfMeetingRooms !== undefined) {
      this.numOfMeetingRooms = props.numOfMeetingRooms;
    }
    if (props.numOfBreakoutSpaces !== undefined) {
      this.numOfBreakoutSpaces = props.numOfBreakoutSpaces;
    }
    if (props.floorplans !== undefined) {
      this.floorplans = props.floorplans;
    }
    if (props.preferredSpace !== undefined) {
      this.preferredSpace = props.preferredSpace;
    }
    if (props.thumbnailImageId !== undefined) {
      this.thumbnailImageId = props.thumbnailImageId;
    }
    if (props.generateReportMapStatus !== undefined) {
      this.generateReportMapStatus = props.generateReportMapStatus;
    }
    if (props.generatedReportMapBucketName !== undefined) {
      this.generatedReportMapBucketName = props.generatedReportMapBucketName;
    }
    if (props.generatedReportMapS3Key !== undefined) {
      this.generatedReportMapS3Key = props.generatedReportMapS3Key;
    }
    if (props.generatedReportMapMimeType !== undefined) {
      this.generatedReportMapMimeType = props.generatedReportMapMimeType;
    }
    if (props.createdBy !== undefined) {
      this.createdBy = props.createdBy;
    }
    if (props.updatedBy !== undefined) {
      this.updatedBy = props.updatedBy;
    }
    if (props.created !== undefined) {
      this.created = props.created;
    }
    if (props.updated !== undefined) {
      this.updated = props.updated;
    }
    if (props.buildingSpace !== undefined) {
      this.buildingSpace = props.buildingSpace;
    }
    if (props.buildingImage !== undefined) {
      this.buildingImage = props.buildingImage;
    }
  }

  getId(): string | null {
    return this.buildingId;
  }

  getBuildingId(): string | null {
    return this.buildingId;
  }

  getBuildingName(): string {
    return this.buildingName;
  }

  getBuildingNameLowercase(): string {
    return this.buildingNameLowercase;
  }

  getOperator(): string {
    return this.operator;
  }

  getOperatorId(): string {
    return this.operatorId;
  }

  getLeaseType(): BuildingLeaseType {
    return this.leaseType;
  }

  getAddress(): string {
    return this.address;
  }

  getAddressLowercase(): string {
    return this.addressLowercase;
  }

  getLocation(): string {
    return this.location;
  }

  getLat(): number {
    return this.lat;
  }

  getLong(): number {
    return this.long;
  }

  getAmenities(): OpportunitySharedAmenity[] {
    return this.amenities;
  }

  getAvailableFrom(): string {
    return this.availableFrom;
  }

  getNumOfDesksFrom(): number {
    return this.numOfDesksFrom;
  }

  getNumOfDesksTo(): number {
    return this.numOfDesksTo;
  }

  getSizeFrom(): number {
    return this.sizeFrom;
  }

  getSizeTo(): number {
    return this.sizeTo;
  }

  getNumOfSpaces(): number {
    return this.numOfSpaces;
  }

  getTransportation(): BuildingTransportation[] {
    return this.transportation;
  }

  getBrochureUrl(): string {
    return this.brochureUrl;
  }

  getWebsiteUrl(): string {
    return this.websiteUrl;
  }

  getOverview(): string {
    return this.overview;
  }

  getSource(): string {
    return this.source;
  }

  getExternalId(): string {
    return this.externalId;
  }

  getStatus(): BuildingStatus {
    return this.status;
  }

  getCalculatedPricePerFtFrom(): number {
    return this.calculatedPricePerFtFrom;
  }

  getCalculatedPricePerFtTo(): number {
    return this.calculatedPricePerFtTo;
  }

  getCalculatedPricePerDeskFrom(): number {
    return this.calculatedPricePerDeskFrom;
  }

  getCalculatedPricePerDeskTo(): number {
    return this.calculatedPricePerDeskTo;
  }

  getCalculatedPricePerMonthFrom(): number {
    return this.calculatedPricePerMonthFrom;
  }

  getCalculatedPricePerMonthTo(): number {
    return this.calculatedPricePerMonthTo;
  }

  getSearchString(): string {
    return this.searchString;
  }

  getAmenitiesString(): string {
    return this.amenitiesString;
  }

  getNumOfKitchens(): number {
    return this.numOfKitchens;
  }

  getNumOfMeetingRooms(): number {
    return this.numOfMeetingRooms;
  }

  getNumOfBreakoutSpaces(): number {
    return this.numOfBreakoutSpaces;
  }

  getFloorplans(): string[] {
    return this.floorplans;
  }

  getPreferredSpace(): BuildingPreferredSpace[] {
    return this.preferredSpace;
  }

  getThumbnailImageId(): string {
    return this.thumbnailImageId;
  }

  getGenerateReportMapStatus(): GenerateReportMapStatus {
    return this.generateReportMapStatus;
  }

  getGeneratedReportMapBucketName(): string {
    return this.generatedReportMapBucketName;
  }

  getGeneratedReportMapS3Key(): string {
    return this.generatedReportMapS3Key;
  }

  getGeneratedReportMapMimeType(): string {
    return this.generatedReportMapMimeType;
  }

  getCreatedBy(): string {
    return this.createdBy;
  }

  getUpdatedBy(): string {
    return this.updatedBy;
  }

  getCreated(): string {
    return this.created;
  }

  getUpdated(): string {
    return this.updated;
  }

  getBuildingSpace(): BuildingSpace[] {
    return this.buildingSpace;
  }

  getBuildingImage(): BuildingImage[] {
    return this.buildingImage;
  }
}
