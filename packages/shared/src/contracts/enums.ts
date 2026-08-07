import { z } from 'zod';

export const BUILDING_STATUSES = ['ACTIVE', 'SHELL', 'DELETED'] as const;
export const BUILDING_LEASE_TYPES = [
  'MANAGED',
  'SERVICED',
  'LEASED',
] as const;
export const BUILDING_SOURCES = ['VALVE', 'EXTERNAL'] as const;
export const BUILDING_SPACE_PLACEMENTS = ['INTERIOR', 'EXTERIOR'] as const;
export const BUILDING_SPACE_AVAILABILITIES = [
  'AVAILABLE',
  'OCCUPIED',
  'UNDER_CONTRACT',
  'RESERVED',
  'DELETED',
  'UNKNOWN',
] as const;
export const IMAGE_SOURCES = ['USER_UPLOAD', 'EXTERNAL'] as const;
export const OPPORTUNITY_SHARED_AMENITIES = [
  'EVENT_SPACE',
  'DISABLED_ACCESS',
  '_247_ACCESS',
  'MANNED_RECEPTION',
  'BIKE_STORAGE',
  'ROOF_TERRACE',
  'SHOWERS',
  'GYM',
  'BIKE_RACK',
  'PET_FRIENDLY',
  'PARKING',
] as const;
export const OPERATOR_FUNDING_ROUNDS = [
  'PRE_SEED',
  'SEED',
  'SERIES_A',
  'SERIES_B',
  'UNKNOWN',
] as const;
export const OPERATOR_SECTOR_TYPES = [
  'GENERAL',
  'TECHNOLOGY',
  'CREATIVE',
  'PROFESSIONAL_SERVICES',
  'OTHER',
  'UNKNOWN',
] as const;
export const OPERATOR_GROWTH_PROFILES = [
  'STABLE',
  'MODERATE_EXTENSTION',
  'HIGH_EXPANSION',
  'HYPER_EXPANSION',
  'UNKNOWN',
] as const;
export const USER_ROLES = ['USER', 'ADMIN'] as const;

export const BuildingStatusSchema = z.enum(BUILDING_STATUSES);
export const BuildingLeaseTypeSchema = z.enum(BUILDING_LEASE_TYPES);
export const BuildingSourceSchema = z.enum(BUILDING_SOURCES);
export const BuildingSpacePlacementSchema = z.enum(
  BUILDING_SPACE_PLACEMENTS,
);
export const BuildingSpaceAvailabilitySchema = z.enum(
  BUILDING_SPACE_AVAILABILITIES,
);
export const ImageSourceSchema = z.enum(IMAGE_SOURCES);
export const OpportunitySharedAmenitySchema = z.enum(
  OPPORTUNITY_SHARED_AMENITIES,
);
export const OperatorFundingRoundSchema = z.enum(OPERATOR_FUNDING_ROUNDS);
export const OperatorSectorTypeSchema = z.enum(OPERATOR_SECTOR_TYPES);
export const OperatorGrowthProfileSchema = z.enum(OPERATOR_GROWTH_PROFILES);
export const UserRoleSchema = z.enum(USER_ROLES);

export type BuildingStatus = z.infer<typeof BuildingStatusSchema>;
export type BuildingLeaseType = z.infer<typeof BuildingLeaseTypeSchema>;
export type BuildingSource = z.infer<typeof BuildingSourceSchema>;
export type BuildingSpacePlacement = z.infer<
  typeof BuildingSpacePlacementSchema
>;
export type BuildingSpaceAvailability = z.infer<
  typeof BuildingSpaceAvailabilitySchema
>;
export type ImageSource = z.infer<typeof ImageSourceSchema>;
export type OpportunitySharedAmenity = z.infer<
  typeof OpportunitySharedAmenitySchema
>;
export type OperatorFundingRound = z.infer<
  typeof OperatorFundingRoundSchema
>;
export type OperatorSectorType = z.infer<typeof OperatorSectorTypeSchema>;
export type OperatorGrowthProfile = z.infer<
  typeof OperatorGrowthProfileSchema
>;
export type UserRole = z.infer<typeof UserRoleSchema>;
