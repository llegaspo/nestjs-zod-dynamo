import { z } from 'zod';
import { EnumArray } from 'zod-models/constants/enum.array';
import { BuildingSchema } from 'src/buildings/dto/create-building.dto';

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
  fundingRound: z.array(z.enum(EnumArray.OPERATOR_FUNDING_ROUND)),
  sectorType: z.array(z.enum(EnumArray.OPERATOR_SECTOR_TYPE)),
  growthProfile: z.array(z.enum(EnumArray.OPERATOR_GROWTH_PROFILE)),
  createdBy: z.string(),
  updatedBy: z.string(),
  managedBuildings: z.array(BuildingSchema),
});

export const CreateOperatorSchema = OperatorSchema.omit({
  operatorId: true,
});

export type CreateInputOperatorType = z.input<typeof CreateOperatorSchema>;
export type CreateOutputOperatorType = z.infer<typeof OperatorSchema>;
