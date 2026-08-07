import {
  BUILDING_LEASE_TYPES,
  BUILDING_STATUSES,
  BuildingSchema,
  type Building,
  type BuildingLeaseType,
  type BuildingStatus,
} from '@building-management/shared';
import { apiRequest } from './api-request';
import type { BuildingModelType } from './city-buildings';

export { BUILDING_LEASE_TYPES, BUILDING_STATUSES };
export type { BuildingLeaseType, BuildingStatus };
export type BuildingRecord = Building;

export type BuildingFormValues = {
  address: string;
  availableFrom: string;
  buildingName: string;
  buildingType: BuildingModelType;
  leaseType: BuildingLeaseType;
  location: string;
  numOfDesksFrom: string;
  numOfDesksTo: string;
  numOfSpaces: string;
  operator: string;
  operatorId: string;
  sizeFrom: string;
  sizeTo: string;
  status: BuildingStatus;
  websiteUrl: string;
  overview: string;
};

export const EMPTY_BUILDING_FORM: BuildingFormValues = {
  address: '',
  availableFrom: '',
  buildingName: '',
  buildingType: 'generic',
  leaseType: 'MANAGED',
  location: '',
  numOfDesksFrom: '0',
  numOfDesksTo: '0',
  numOfSpaces: '0',
  operator: '',
  operatorId: '',
  sizeFrom: '0',
  sizeTo: '0',
  status: 'ACTIVE',
  websiteUrl: '',
  overview: '',
};

function searchableText(values: BuildingFormValues) {
  return [
    values.buildingName,
    values.operator,
    values.address,
    values.location,
  ]
    .join(' ')
    .trim()
    .toLowerCase();
}

export function buildingToForm(
  building: BuildingRecord,
  buildingType: BuildingModelType,
): BuildingFormValues {
  return {
    address: building.address,
    availableFrom: building.availableFrom,
    buildingName: building.buildingName,
    buildingType,
    leaseType: building.leaseType,
    location: building.location,
    numOfDesksFrom: String(building.numOfDesksFrom),
    numOfDesksTo: String(building.numOfDesksTo),
    numOfSpaces: String(building.numOfSpaces),
    operator: building.operator,
    operatorId: building.operatorId,
    sizeFrom: String(building.sizeFrom),
    sizeTo: String(building.sizeTo),
    status: building.status,
    websiteUrl: building.websiteUrl,
    overview: building.overview,
  };
}

export function createBuildingPayload(
  values: BuildingFormValues,
  sceneId: string,
) {
  const now = new Date().toISOString();

  return {
    buildingName: values.buildingName.trim(),
    buildingNameLowercase: values.buildingName.trim().toLowerCase(),
    operator: values.operator.trim(),
    operatorId: values.operatorId,
    leaseType: values.leaseType,
    address: values.address.trim(),
    addressLowercase: values.address.trim().toLowerCase(),
    location: values.location.trim(),
    lat: 0,
    long: 0,
    amenities: [],
    availableFrom: values.availableFrom,
    numOfDesksFrom: Number(values.numOfDesksFrom),
    numOfDesksTo: Number(values.numOfDesksTo),
    sizeFrom: Number(values.sizeFrom),
    sizeTo: Number(values.sizeTo),
    numOfSpaces: Number(values.numOfSpaces),
    transportation: [],
    brochureUrl: '',
    websiteUrl: values.websiteUrl.trim(),
    overview: values.overview.trim(),
    source: 'THREE_JS_UI',
    externalId: sceneId,
    status: values.status,
    calculatedPricePerFtFrom: 0,
    calculatedPricePerFtTo: 0,
    calculatedPricePerDeskFrom: 0,
    calculatedPricePerDeskTo: 0,
    calculatedPricePerMonthFrom: 0,
    calculatedPricePerMonthTo: 0,
    searchString: searchableText(values),
    amenitiesString: '',
    numOfKitchens: 0,
    numOfMeetingRooms: 0,
    numOfBreakoutSpaces: 0,
    floorplans: [],
    preferredSpace: [],
    thumbnailImageId: '',
    generateReportMapStatus: 'PENDING' as const,
    generatedReportMapBucketName: '',
    generatedReportMapS3Key: '',
    generatedReportMapMimeType: '',
    createdBy: 'three-js-ui',
    updatedBy: 'three-js-ui',
    created: now,
    updated: now,
    buildingSpace: [],
    buildingImage: [],
  };
}

export function updateBuildingPayload(
  values: BuildingFormValues,
  sceneId: string,
) {
  return {
    address: values.address.trim(),
    addressLowercase: values.address.trim().toLowerCase(),
    availableFrom: values.availableFrom,
    buildingName: values.buildingName.trim(),
    buildingNameLowercase: values.buildingName.trim().toLowerCase(),
    externalId: sceneId,
    leaseType: values.leaseType,
    location: values.location.trim(),
    numOfDesksFrom: Number(values.numOfDesksFrom),
    numOfDesksTo: Number(values.numOfDesksTo),
    numOfSpaces: Number(values.numOfSpaces),
    operator: values.operator.trim(),
    operatorId: values.operatorId,
    searchString: searchableText(values),
    sizeFrom: Number(values.sizeFrom),
    sizeTo: Number(values.sizeTo),
    status: values.status,
    websiteUrl: values.websiteUrl.trim(),
    overview: values.overview.trim(),
    updated: new Date().toISOString(),
    updatedBy: 'three-js-ui',
  };
}

export function getBuildings() {
  return apiRequest<unknown>('/api/buildings').then((payload) =>
    BuildingSchema.array().parse(payload),
  );
}

export function createBuilding(payload: ReturnType<typeof createBuildingPayload>) {
  return apiRequest<unknown>('/api/buildings', {
    method: 'POST',
    body: JSON.stringify(payload),
  }).then((responsePayload) => BuildingSchema.parse(responsePayload));
}

export function updateBuilding(
  buildingId: string,
  payload: ReturnType<typeof updateBuildingPayload>,
) {
  return apiRequest<unknown>(
    `/api/buildings/${encodeURIComponent(buildingId)}`,
    {
      method: 'PATCH',
      body: JSON.stringify(payload),
    },
  ).then((responsePayload) => BuildingSchema.parse(responsePayload));
}

export function deleteBuilding(buildingId: string) {
  return apiRequest<null>(
    `/api/buildings/${encodeURIComponent(buildingId)}`,
    { method: 'DELETE' },
  );
}
