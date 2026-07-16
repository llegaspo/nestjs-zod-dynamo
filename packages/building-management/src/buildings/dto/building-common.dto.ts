import { z } from 'zod';
import { EnumArray } from 'zod-models/constants/enum.array';

export const BuildingAmenities = z
  .array(z.enum(EnumArray.OPPORTUNITY_SHARED_AMENITY))
  .default([]);

export const BuildingTransportation = z
  .array(z.object().catchall(z.any()).default({}))
  .default([]);

export const BuildingPreferredSpaces = z
  .array(z.object().catchall(z.any()))
  .default([]);
