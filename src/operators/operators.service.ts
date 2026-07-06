import { BadRequestException, Injectable } from '@nestjs/common';
import {
  CreateOperatorSchema,
  OperatorSchema,
  type CreateInputOperatorType,
  type CreateOutputOperatorType,
} from './dto/create-operator.dto';
import {
  UpdateOperatorSchema,
  type UpdateOperatorType,
} from './dto/update-operator.dto';
import { Operator } from './entities/operator.entity';
import { OperatorRepository } from './operators.repository';

@Injectable()
export class OperatorsService {
  constructor(private readonly operatorRepo: OperatorRepository) {}

  private toDto(input: Operator): CreateOutputOperatorType {
    return OperatorSchema.parse({
      operatorId: input.getOperatorId(),
      name: input.getName(),
      searchString: input.getSearchString(),
      leaseType: input.getLeaseType(),
      source: input.getSource(),
      logoBucket: input.getLogoBucket(),
      logoS3Key: input.getLogoS3Key(),
      logoMimeType: input.getLogoMimeType(),
      logoExtUrl: input.getLogoExtUrl(),
      version: input.getVersion(),
      fundingRound: input.getFundingRound(),
      sectorType: input.getSectorType(),
      growthProfile: input.getGrowthProfile(),
      createdBy: input.getCreatedBy(),
      updatedBy: input.getUpdatedBy(),
      managedBuildings: input.getManagedBuildings(),
    });
  }

  async create(
    createOperatorDto: CreateInputOperatorType,
  ): Promise<CreateOutputOperatorType> {
    const parsedOperator = CreateOperatorSchema.safeParse(createOperatorDto);
    if (!parsedOperator.success) {
      throw new BadRequestException(parsedOperator.error.issues);
    }

    const res = await this.operatorRepo.save(
      Operator.create({
        name: parsedOperator.data.name,
        searchString: parsedOperator.data.searchString,
        leaseType: parsedOperator.data.leaseType,
        source: parsedOperator.data.source,
        logoBucket: parsedOperator.data.logoBucket,
        logoS3Key: parsedOperator.data.logoS3Key,
        logoMimeType: parsedOperator.data.logoMimeType,
        logoExtUrl: parsedOperator.data.logoExtUrl,
        version: parsedOperator.data.version,
        fundingRound: parsedOperator.data.fundingRound,
        sectorType: parsedOperator.data.sectorType,
        growthProfile: parsedOperator.data.growthProfile,
        createdBy: parsedOperator.data.createdBy,
        updatedBy: parsedOperator.data.updatedBy,
        managedBuildings: parsedOperator.data.managedBuildings,
      }),
    );

    return this.toDto(res);
  }

  async findAll(): Promise<CreateOutputOperatorType[]> {
    const res = await this.operatorRepo.findAll();
    return res.map((operator) => this.toDto(operator));
  }

  async findById(id: string): Promise<CreateOutputOperatorType | null> {
    const res = await this.operatorRepo.findById(id);
    if (!res) return null;
    return this.toDto(res);
  }

  async update(
    id: string,
    updateOperatorDto: UpdateOperatorType,
  ): Promise<CreateOutputOperatorType | null> {
    const parsedOperator = UpdateOperatorSchema.safeParse(updateOperatorDto);
    if (!parsedOperator.success) {
      throw new BadRequestException(parsedOperator.error.issues);
    }

    const res = await this.operatorRepo.findById(id);

    if (!res) return null;

    res.update(parsedOperator.data);

    const updatedOperator = await this.operatorRepo.save(res);
    return this.toDto(updatedOperator);
  }

  async delete(id: string) {
    await this.operatorRepo.deleteById(id);
  }
}
