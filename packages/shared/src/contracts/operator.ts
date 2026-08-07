import { z } from 'zod';
import { BuildingSchema } from './building';
import {
  OperatorFundingRoundSchema,
  OperatorGrowthProfileSchema,
  OperatorSectorTypeSchema,
} from './enums';

export const OperatorSchema = z.object({
  operatorId: z.string(),
  name: z.string(),
  searchString: z.string(),
  leaseType: z.string(),
  source: z.string(),
  logoBucket: z.string(),
  logoS3Key: z.string(),
  logoMimeType: z.string(),
  logoExtUrl: z.string(),
  version: z.number().default(1),
  fundingRound: z.array(OperatorFundingRoundSchema),
  sectorType: z.array(OperatorSectorTypeSchema),
  growthProfile: z.array(OperatorGrowthProfileSchema),
  createdBy: z.string(),
  updatedBy: z.string(),
  managedBuildings: z.array(BuildingSchema),
});

export const CreateOperatorSchema = OperatorSchema.omit({ operatorId: true });
export const UpdateOperatorSchema = CreateOperatorSchema.partial();

export type Operator = z.infer<typeof OperatorSchema>;
export type CreateOperatorInput = z.input<typeof CreateOperatorSchema>;
export type UpdateOperatorInput = z.input<typeof UpdateOperatorSchema>;
