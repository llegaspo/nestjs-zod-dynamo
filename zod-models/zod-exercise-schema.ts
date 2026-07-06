import { z } from 'zod';
import { EnumArray } from './constants/enum.array';

export const UserData = z.object({
  country: z.string().default(''),
});

export const UserSchema = z.object({
  userRole: z.enum(['USER', 'ADMIN']),
  userId: z.string().ulid(),
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  data: UserData,
});

export const EmailTemplateData = z.object({
  htmlData: z.string(),
  textData: z.string(),
});

export const EmailTemplate = z.object({
  emailTemplateId: z.string().ulid(),
  subject: z.string(),
  data: EmailTemplateData,
});

export const BuildingAmenities = z
  .array(z.enum(EnumArray.OPPORTUNITY_SHARED_AMENITY))
  .default([]);

export const BuildingTransportation = z
  .array(z.object().catchall(z.any()).default({}))
  .default([]);

export const BuildingPreferredSpaces = z
  .array(z.object().catchall(z.any()))
  .default([]);

export const BuildingImageSchema = z.object({
  buildingImageId: z.string().ulid(),
  buildingId: z.string(),
  bucketName: z.string(),
  key: z.string(),
  mimeType: z.string(),
  url: z.string().url(),
  source: z.enum(EnumArray.IMAGE_SOURCE),
  createdBy: z.string(),
  updatedBy: z.string(),
});

export const SpaceImageSchema = z.object({
  spaceImageId: z.string().ulid(),
  buildingSpaceId: z.string(),
  buildingId: z.string(),
  bucketName: z.string(),
  key: z.string(),
  mimeType: z.string(),
  url: z.string(),
  type: z.string(),
  source: z.enum(EnumArray.IMAGE_SOURCE),
  createdBy: z.string(),
  updatedBy: z.string(),
});
export const BuildingSpaceSchema = z.object({
  buildingSpaceId: z.string().ulid(),
  buildingId: z.string(),
  buildingName: z.string(),
  spaceNumber: z.string(),
  name: z.string(),
  availability: z.string(),
  availableFrom: z.string(),
  termLength: z.number(),
  placement: z.enum(EnumArray.BUILDING_SPACE_PLACEMENT),
  floor: z.string(),
  floorplans: z.array(z.string()),
  pcm: z.number(),
  calculatedPricePerMonth: z.number(),
  sqft: z.number(),
  pricePerFt: z.number(),
  calculatedPricePerFt: z.number(),
  numOfDesks: z.number(),
  pricePerDesk: z.number(),
  calculatedPricePerDesk: z.number(),
  description: z.string(),
  amenities: BuildingAmenities,
  source: z.enum(EnumArray.BUILDING_SOURCE),
  leaseType: z.string(),
  externalId: z.string(),
  platformId: z.string(),
  spaceLocation: z.string(),
  operatorId: z.string(),
  operator: z.string(),
  address: z.string(),
  lat: z.number(),
  long: z.number(),
  amenitiesString: z.string(),
  numOfKitchens: z.number(),
  numOfMeetingRooms: z.number(),
  numOfBreakoutSpaces: z.number(),
  thumbnailImageId: z.string(),
  createdBy: z.string(),
  updatedBy: z.string(),
  created: z.string(),
  updated: z.string(),
  spaceImage: z.array(SpaceImageSchema),
});

export const BuildingSchema = z.object({
  buildingId: z.string().ulid(),
  buildingName: z.string(),
  buildingNameLowercase: z.string(),
  operator: z.string(),
  operatorId: z.string(),
  leaseType: z.enum(EnumArray.BUILDING_LEASE_TYPE),
  address: z.string(),
  addressLowercase: z.string(),
  location: z.string(),
  lat: z.number(),
  long: z.number(),
  amenities: BuildingAmenities,
  availableFrom: z.string(),
  numOfDesksFrom: z.number(),
  numOfDesksTo: z.number(),
  sizeFrom: z.number(),
  sizeTo: z.number(),
  numOfSpaces: z.number(),
  transportation: BuildingTransportation,
  brochureUrl: z.string(),
  websiteUrl: z.string(),
  overview: z.string(),
  source: z.string(),
  externalId: z.string(),
  status: z.enum(EnumArray.BUILDING_STATUS),
  calculatedPricePerFtFrom: z.number(),
  calculatedPricePerFtTo: z.number(),
  calculatedPricePerDeskFrom: z.number(),
  calculatedPricePerDeskTo: z.number(),
  calculatedPricePerMonthFrom: z.number(),
  calculatedPricePerMonthTo: z.number(),
  searchString: z.string(),
  amenitiesString: z.string(),
  numOfKitchens: z.number(),
  numOfMeetingRooms: z.number(),
  numOfBreakoutSpaces: z.number(),
  floorplans: z.array(z.string()),
  preferredSpace: BuildingPreferredSpaces,
  thumbnailImageId: z.string(),
  generateReportMapStatus: z.enum([
    'PENDING',
    'PROCESSING',
    'GENERATED',
    'MODIFIED',
    'FAILED',
  ]),
  generatedReportMapBucketName: z.string(),
  generatedReportMapS3Key: z.string(),
  generatedReportMapMimeType: z.string(),
  createdBy: z.string(),
  updatedBy: z.string(),
  created: z.string(),
  updated: z.string(),
  buildingSpace: z.array(BuildingSpaceSchema),
  buildingImage: z.array(BuildingImageSchema),
});

export const Operator = z.object({
  operatorId: z.string().ulid(),
  name: z.string(),
  searchString: z.string(),
  leaseType: z.string(),
  source: z.string(),
  logoBucket: z.string(),
  logoS3Key: z.string(),
  logoMimeType: z.string(),
  logoExtUrl: z.string(),
  version: z.number().default(1),
  fundingRound: z.array(z.enum(EnumArray.OPERATOR_FUNDING_ROUND)),
  sectorType: z.array(z.enum(EnumArray.OPERATOR_SECTOR_TYPE)),
  growthProfile: z.array(z.enum(EnumArray.OPERATOR_GROWTH_PROFILE)),
  createdBy: z.string(),
  updatedBy: z.string(),
  managedBuildings: z.array(BuildingSchema),
});
