import {
  OPERATOR_FUNDING_ROUNDS,
  OPERATOR_GROWTH_PROFILES,
  OPERATOR_SECTOR_TYPES,
  OperatorSchema,
  type BuildingLeaseType,
  type Operator,
  type OperatorFundingRound,
  type OperatorGrowthProfile,
  type OperatorSectorType,
} from '@building-management/shared';
import { apiRequest } from './api-request';

export {
  OPERATOR_FUNDING_ROUNDS,
  OPERATOR_GROWTH_PROFILES,
  OPERATOR_SECTOR_TYPES,
};
export type OperatorRecord = Operator;

export type OperatorFormValues = {
  fundingRound: OperatorFundingRound;
  growthProfile: OperatorGrowthProfile;
  leaseType: BuildingLeaseType;
  name: string;
  sectorType: OperatorSectorType;
};

export const EMPTY_OPERATOR_FORM: OperatorFormValues = {
  fundingRound: 'UNKNOWN',
  growthProfile: 'UNKNOWN',
  leaseType: 'MANAGED',
  name: '',
  sectorType: 'GENERAL',
};

export function getOperators() {
  return apiRequest<unknown>('/api/operators').then((payload) =>
    OperatorSchema.array().parse(payload),
  );
}

export function createOperator(values: OperatorFormValues) {
  const name = values.name.trim();

  return apiRequest<unknown>('/api/operators', {
    method: 'POST',
    body: JSON.stringify({
      name,
      searchString: name.toLowerCase(),
      leaseType: values.leaseType,
      source: 'THREE_JS_UI',
      logoBucket: '',
      logoS3Key: '',
      logoMimeType: '',
      logoExtUrl: '',
      version: 1,
      fundingRound: [values.fundingRound],
      sectorType: [values.sectorType],
      growthProfile: [values.growthProfile],
      createdBy: 'three-js-ui',
      updatedBy: 'three-js-ui',
      managedBuildings: [],
    }),
  }).then((payload) => OperatorSchema.parse(payload));
}
