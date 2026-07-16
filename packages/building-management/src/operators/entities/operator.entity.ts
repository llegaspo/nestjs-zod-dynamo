import type {
  OperatorFundingRound,
  OperatorGrowthProfile,
  OperatorSectorType,
} from 'zod-models/constants/building.enum';
import type { CreateOutputBuildingDto } from 'src/buildings/dto/create-building.dto';

type OperatorProps = {
  name: string;
  searchString: string;
  leaseType: string;
  source: string;
  logoBucket: string;
  logoS3Key: string;
  logoMimeType: string;
  logoExtUrl: string;
  version: number;
  fundingRound: OperatorFundingRound[];
  sectorType: OperatorSectorType[];
  growthProfile: OperatorGrowthProfile[];
  createdBy: string;
  updatedBy: string;
  managedBuildings: CreateOutputBuildingDto[];
};

type OperatorPropsRecons = OperatorProps & {
  operatorId: string;
};

type UpdateOperatorProps = Partial<OperatorProps>;

export class Operator {
  private constructor(
    private readonly operatorId: string | null,
    private name: string,
    private searchString: string,
    private leaseType: string,
    private source: string,
    private logoBucket: string,
    private logoS3Key: string,
    private logoMimeType: string,
    private logoExtUrl: string,
    private version: number,
    private fundingRound: OperatorFundingRound[],
    private sectorType: OperatorSectorType[],
    private growthProfile: OperatorGrowthProfile[],
    private createdBy: string,
    private updatedBy: string,
    private managedBuildings: CreateOutputBuildingDto[],
  ) {}

  static create(props: OperatorProps): Operator {
    return new Operator(
      null,
      props.name,
      props.searchString,
      props.leaseType,
      props.source,
      props.logoBucket,
      props.logoS3Key,
      props.logoMimeType,
      props.logoExtUrl,
      props.version,
      props.fundingRound,
      props.sectorType,
      props.growthProfile,
      props.createdBy,
      props.updatedBy,
      props.managedBuildings,
    );
  }

  static reconstitute(props: OperatorPropsRecons): Operator {
    return new Operator(
      props.operatorId,
      props.name,
      props.searchString,
      props.leaseType,
      props.source,
      props.logoBucket,
      props.logoS3Key,
      props.logoMimeType,
      props.logoExtUrl,
      props.version,
      props.fundingRound,
      props.sectorType,
      props.growthProfile,
      props.createdBy,
      props.updatedBy,
      props.managedBuildings,
    );
  }

  update(props: UpdateOperatorProps): void {
    if (props.name !== undefined) this.name = props.name;
    if (props.searchString !== undefined)
      this.searchString = props.searchString;
    if (props.leaseType !== undefined) this.leaseType = props.leaseType;
    if (props.source !== undefined) this.source = props.source;
    if (props.logoBucket !== undefined) this.logoBucket = props.logoBucket;
    if (props.logoS3Key !== undefined) this.logoS3Key = props.logoS3Key;
    if (props.logoMimeType !== undefined)
      this.logoMimeType = props.logoMimeType;
    if (props.logoExtUrl !== undefined) this.logoExtUrl = props.logoExtUrl;
    if (props.version !== undefined) this.version = props.version;
    if (props.fundingRound !== undefined)
      this.fundingRound = props.fundingRound;
    if (props.sectorType !== undefined) this.sectorType = props.sectorType;
    if (props.growthProfile !== undefined)
      this.growthProfile = props.growthProfile;
    if (props.createdBy !== undefined) this.createdBy = props.createdBy;
    if (props.updatedBy !== undefined) this.updatedBy = props.updatedBy;
    if (props.managedBuildings !== undefined)
      this.managedBuildings = props.managedBuildings;
  }

  getOperatorId(): string | null {
    return this.operatorId;
  }

  getName(): string {
    return this.name;
  }

  getSearchString(): string {
    return this.searchString;
  }

  getLeaseType(): string {
    return this.leaseType;
  }

  getSource(): string {
    return this.source;
  }

  getLogoBucket(): string {
    return this.logoBucket;
  }

  getLogoS3Key(): string {
    return this.logoS3Key;
  }

  getLogoMimeType(): string {
    return this.logoMimeType;
  }

  getLogoExtUrl(): string {
    return this.logoExtUrl;
  }

  getVersion(): number {
    return this.version;
  }

  getFundingRound(): OperatorFundingRound[] {
    return this.fundingRound;
  }

  getSectorType(): OperatorSectorType[] {
    return this.sectorType;
  }

  getGrowthProfile(): OperatorGrowthProfile[] {
    return this.growthProfile;
  }

  getCreatedBy(): string {
    return this.createdBy;
  }

  getUpdatedBy(): string {
    return this.updatedBy;
  }

  getManagedBuildings(): CreateOutputBuildingDto[] {
    return this.managedBuildings;
  }
}
