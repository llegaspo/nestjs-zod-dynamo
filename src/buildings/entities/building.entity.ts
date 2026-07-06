import type {
  BuildingLeaseType,
  BuildingSource,
} from 'zod-models/constants/building.enum';
import type { ImageSource } from 'zod-models/constants/image.enum';
import type {
  BuildingSpaceAvailability,
  BuildingSpacePlacement,
  OpportunitySharedAmenity,
} from 'zod-models/constants/opportunity.enum';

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

type BuildingProps = {
  buildingSpaceId: string | null;
  buildingId: string;
  buildingName: string;
  spaceNumber: string;
  name: string;
  availability: BuildingSpaceAvailability;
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
  leaseType: BuildingLeaseType;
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

export type CreateBuildingProps = Omit<BuildingProps, 'buildingSpaceId'>;
export type ReconstituteBuildingProps = BuildingProps & {
  buildingSpaceId: string;
};
export type UpdateBuildingProps = Partial<
  Omit<BuildingProps, 'buildingSpaceId'>
>;

export class Building {
  private constructor(
    private readonly buildingSpaceId: string | null,
    private buildingId: string,
    private buildingName: string,
    private spaceNumber: string,
    private name: string,
    private availability: BuildingSpaceAvailability,
    private availableFrom: string,
    private termLength: number,
    private placement: BuildingSpacePlacement,
    private floor: string,
    private floorplans: string[],
    private pcm: number,
    private calculatedPricePerMonth: number,
    private sqft: number,
    private pricePerFt: number,
    private calculatedPricePerFt: number,
    private numOfDesks: number,
    private pricePerDesk: number,
    private calculatedPricePerDesk: number,
    private description: string,
    private amenities: OpportunitySharedAmenity[],
    private source: BuildingSource,
    private leaseType: BuildingLeaseType,
    private externalId: string,
    private platformId: string,
    private spaceLocation: string,
    private operatorId: string,
    private operator: string,
    private address: string,
    private lat: number,
    private long: number,
    private amenitiesString: string,
    private numOfKitchens: number,
    private numOfMeetingRooms: number,
    private numOfBreakoutSpaces: number,
    private thumbnailImageId: string,
    private createdBy: string,
    private updatedBy: string,
    private created: string,
    private updated: string,
    private spaceImage: SpaceImage[],
  ) {}

  static create(props: CreateBuildingProps): Building {
    return new Building(
      null,
      props.buildingId,
      props.buildingName,
      props.spaceNumber,
      props.name,
      props.availability,
      props.availableFrom,
      props.termLength,
      props.placement,
      props.floor,
      props.floorplans,
      props.pcm,
      props.calculatedPricePerMonth,
      props.sqft,
      props.pricePerFt,
      props.calculatedPricePerFt,
      props.numOfDesks,
      props.pricePerDesk,
      props.calculatedPricePerDesk,
      props.description,
      props.amenities,
      props.source,
      props.leaseType,
      props.externalId,
      props.platformId,
      props.spaceLocation,
      props.operatorId,
      props.operator,
      props.address,
      props.lat,
      props.long,
      props.amenitiesString,
      props.numOfKitchens,
      props.numOfMeetingRooms,
      props.numOfBreakoutSpaces,
      props.thumbnailImageId,
      props.createdBy,
      props.updatedBy,
      props.created,
      props.updated,
      props.spaceImage,
    );
  }

  static reconstitute(props: ReconstituteBuildingProps): Building {
    return new Building(
      props.buildingSpaceId,
      props.buildingId,
      props.buildingName,
      props.spaceNumber,
      props.name,
      props.availability,
      props.availableFrom,
      props.termLength,
      props.placement,
      props.floor,
      props.floorplans,
      props.pcm,
      props.calculatedPricePerMonth,
      props.sqft,
      props.pricePerFt,
      props.calculatedPricePerFt,
      props.numOfDesks,
      props.pricePerDesk,
      props.calculatedPricePerDesk,
      props.description,
      props.amenities,
      props.source,
      props.leaseType,
      props.externalId,
      props.platformId,
      props.spaceLocation,
      props.operatorId,
      props.operator,
      props.address,
      props.lat,
      props.long,
      props.amenitiesString,
      props.numOfKitchens,
      props.numOfMeetingRooms,
      props.numOfBreakoutSpaces,
      props.thumbnailImageId,
      props.createdBy,
      props.updatedBy,
      props.created,
      props.updated,
      props.spaceImage,
    );
  }

  update(props: UpdateBuildingProps): void {
    if (props.buildingId !== undefined) {
      this.buildingId = props.buildingId;
    }
    if (props.buildingName !== undefined) {
      this.buildingName = props.buildingName;
    }
    if (props.spaceNumber !== undefined) {
      this.spaceNumber = props.spaceNumber;
    }
    if (props.name !== undefined) {
      this.name = props.name;
    }
    if (props.availability !== undefined) {
      this.availability = props.availability;
    }
    if (props.availableFrom !== undefined) {
      this.availableFrom = props.availableFrom;
    }
    if (props.termLength !== undefined) {
      this.termLength = props.termLength;
    }
    if (props.placement !== undefined) {
      this.placement = props.placement;
    }
    if (props.floor !== undefined) {
      this.floor = props.floor;
    }
    if (props.floorplans !== undefined) {
      this.floorplans = props.floorplans;
    }
    if (props.pcm !== undefined) {
      this.pcm = props.pcm;
    }
    if (props.calculatedPricePerMonth !== undefined) {
      this.calculatedPricePerMonth = props.calculatedPricePerMonth;
    }
    if (props.sqft !== undefined) {
      this.sqft = props.sqft;
    }
    if (props.pricePerFt !== undefined) {
      this.pricePerFt = props.pricePerFt;
    }
    if (props.calculatedPricePerFt !== undefined) {
      this.calculatedPricePerFt = props.calculatedPricePerFt;
    }
    if (props.numOfDesks !== undefined) {
      this.numOfDesks = props.numOfDesks;
    }
    if (props.pricePerDesk !== undefined) {
      this.pricePerDesk = props.pricePerDesk;
    }
    if (props.calculatedPricePerDesk !== undefined) {
      this.calculatedPricePerDesk = props.calculatedPricePerDesk;
    }
    if (props.description !== undefined) {
      this.description = props.description;
    }
    if (props.amenities !== undefined) {
      this.amenities = props.amenities;
    }
    if (props.source !== undefined) {
      this.source = props.source;
    }
    if (props.leaseType !== undefined) {
      this.leaseType = props.leaseType;
    }
    if (props.externalId !== undefined) {
      this.externalId = props.externalId;
    }
    if (props.platformId !== undefined) {
      this.platformId = props.platformId;
    }
    if (props.spaceLocation !== undefined) {
      this.spaceLocation = props.spaceLocation;
    }
    if (props.operatorId !== undefined) {
      this.operatorId = props.operatorId;
    }
    if (props.operator !== undefined) {
      this.operator = props.operator;
    }
    if (props.address !== undefined) {
      this.address = props.address;
    }
    if (props.lat !== undefined) {
      this.lat = props.lat;
    }
    if (props.long !== undefined) {
      this.long = props.long;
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
    if (props.thumbnailImageId !== undefined) {
      this.thumbnailImageId = props.thumbnailImageId;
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
    if (props.spaceImage !== undefined) {
      this.spaceImage = props.spaceImage;
    }
  }

  getId(): string | null {
    return this.buildingSpaceId;
  }

  getBuildingSpaceId(): string | null {
    return this.buildingSpaceId;
  }

  getBuildingId(): string {
    return this.buildingId;
  }

  getBuildingName(): string {
    return this.buildingName;
  }

  getSpaceNumber(): string {
    return this.spaceNumber;
  }

  getName(): string {
    return this.name;
  }

  getAvailability(): BuildingSpaceAvailability {
    return this.availability;
  }

  getAvailableFrom(): string {
    return this.availableFrom;
  }

  getTermLength(): number {
    return this.termLength;
  }

  getPlacement(): BuildingSpacePlacement {
    return this.placement;
  }

  getFloor(): string {
    return this.floor;
  }

  getFloorplans(): string[] {
    return this.floorplans;
  }

  getPcm(): number {
    return this.pcm;
  }

  getCalculatedPricePerMonth(): number {
    return this.calculatedPricePerMonth;
  }

  getSqft(): number {
    return this.sqft;
  }

  getPricePerFt(): number {
    return this.pricePerFt;
  }

  getCalculatedPricePerFt(): number {
    return this.calculatedPricePerFt;
  }

  getNumOfDesks(): number {
    return this.numOfDesks;
  }

  getPricePerDesk(): number {
    return this.pricePerDesk;
  }

  getCalculatedPricePerDesk(): number {
    return this.calculatedPricePerDesk;
  }

  getDescription(): string {
    return this.description;
  }

  getAmenities(): OpportunitySharedAmenity[] {
    return this.amenities;
  }

  getSource(): BuildingSource {
    return this.source;
  }

  getLeaseType(): BuildingLeaseType {
    return this.leaseType;
  }

  getExternalId(): string {
    return this.externalId;
  }

  getPlatformId(): string {
    return this.platformId;
  }

  getSpaceLocation(): string {
    return this.spaceLocation;
  }

  getOperatorId(): string {
    return this.operatorId;
  }

  getOperator(): string {
    return this.operator;
  }

  getAddress(): string {
    return this.address;
  }

  getLat(): number {
    return this.lat;
  }

  getLong(): number {
    return this.long;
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

  getThumbnailImageId(): string {
    return this.thumbnailImageId;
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

  getSpaceImage(): SpaceImage[] {
    return this.spaceImage;
  }
}
