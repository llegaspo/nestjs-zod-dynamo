import { z } from 'zod';
import { EnumArray } from 'zod-models/constants/enum.array';
import { BuildingSpaceSchema } from './create-building-space.dto';
import { BuildingImageSchema } from './create-building-image.dto';
export {
  BuildingAmenities,
  BuildingTransportation,
  BuildingPreferredSpaces,
} from './building-common.dto';
import {
  BuildingAmenities,
  BuildingTransportation,
  BuildingPreferredSpaces,
} from './building-common.dto';

export const BuildingSchema = z.object({
  buildingId: z.string(),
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
  buildingSpace: z.array(BuildingSpaceSchema).default([]),
  buildingImage: z.array(BuildingImageSchema).default([]),
});

export const CreateBuildingSchema = BuildingSchema.omit({
  buildingId: true,
});

export type CreateInputBuildingDto = z.input<typeof CreateBuildingSchema>;
export type CreateOutputBuildingDto = z.infer<typeof BuildingSchema>;
