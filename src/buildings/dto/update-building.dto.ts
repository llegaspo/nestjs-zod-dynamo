import { z } from 'zod';
import { BuildingSchema } from './create-building.dto';

export const UpdateBuildingSchema = BuildingSchema.omit({
  buildingId: true,
}).partial();

export type UpdateBuildingDto = z.infer<typeof UpdateBuildingSchema>;
