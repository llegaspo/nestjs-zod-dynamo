import { z } from 'zod';
import { EnumArray } from 'zod-models/constants/enum.array';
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
