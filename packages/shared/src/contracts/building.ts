import { z } from 'zod';
import {
  BuildingLeaseTypeSchema,
  BuildingSourceSchema,
  BuildingSpacePlacementSchema,
  BuildingStatusSchema,
  ImageSourceSchema,
  OpportunitySharedAmenitySchema,
} from './enums';

export const BuildingAmenitiesSchema = z
  .array(OpportunitySharedAmenitySchema)
  .default([]);
export const BuildingTransportationSchema = z
  .array(z.object().catchall(z.any()).default({}))
  .default([]);
export const BuildingPreferredSpacesSchema = z
  .array(z.object().catchall(z.any()))
  .default([]);

export const BuildingImageSchema = z.object({
  buildingImageId: z.string().ulid(),
  buildingId: z.string(),
  bucketName: z.string(),
  key: z.string(),
  mimeType: z.string(),
  url: z.string().url(),
  source: ImageSourceSchema,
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
  source: ImageSourceSchema,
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
  placement: BuildingSpacePlacementSchema,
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
  amenities: BuildingAmenitiesSchema,
  source: BuildingSourceSchema,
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
  spaceImage: z.array(SpaceImageSchema).default([]),
});

export const BuildingSchema = z.object({
  buildingId: z.string(),
  buildingName: z.string(),
  buildingNameLowercase: z.string(),
  operator: z.string(),
  operatorId: z.string(),
  leaseType: BuildingLeaseTypeSchema,
  address: z.string(),
  addressLowercase: z.string(),
  location: z.string(),
  lat: z.number(),
  long: z.number(),
  amenities: BuildingAmenitiesSchema,
  availableFrom: z.string(),
  numOfDesksFrom: z.number(),
  numOfDesksTo: z.number(),
  sizeFrom: z.number(),
  sizeTo: z.number(),
  numOfSpaces: z.number(),
  transportation: BuildingTransportationSchema,
  brochureUrl: z.string(),
  websiteUrl: z.string(),
  overview: z.string(),
  source: z.string(),
  externalId: z.string(),
  status: BuildingStatusSchema,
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
  preferredSpace: BuildingPreferredSpacesSchema,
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
  buildingSpace: z.array(BuildingSpaceSchema).default([]),
  buildingImage: z.array(BuildingImageSchema).default([]),
});

export const CreateBuildingSchema = BuildingSchema.omit({ buildingId: true });
export const UpdateBuildingSchema = CreateBuildingSchema.partial();

export type Building = z.infer<typeof BuildingSchema>;
export type CreateBuildingInput = z.input<typeof CreateBuildingSchema>;
export type UpdateBuildingInput = z.input<typeof UpdateBuildingSchema>;
export type BuildingImage = z.infer<typeof BuildingImageSchema>;
export type BuildingSpace = z.infer<typeof BuildingSpaceSchema>;
export type SpaceImage = z.infer<typeof SpaceImageSchema>;
export type BuildingTransportation = z.infer<
  typeof BuildingTransportationSchema
>[number];
export type BuildingPreferredSpace = z.infer<
  typeof BuildingPreferredSpacesSchema
>[number];
export type GenerateReportMapStatus = Building['generateReportMapStatus'];
