import { z } from 'zod';
import { EnumArray } from 'zod-models/constants/enum.array';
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
