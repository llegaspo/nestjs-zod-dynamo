import { BadRequestException, Injectable } from '@nestjs/common';
import {
  BuildingSchema,
  CreateBuildingSchema,
  type CreateInputBuildingDto,
  type CreateOutputBuildingDto,
} from './dto/create-building.dto';
import {
  UpdateBuildingSchema,
  type UpdateBuildingDto,
} from './dto/update-building.dto';
import { BuildingDetails } from './entities/building-details.entity';
import { BuildingRepository } from './buildings.repository';

@Injectable()
export class BuildingsService {
  constructor(private readonly buildingRepo: BuildingRepository) {}

  private toDto(input: BuildingDetails): CreateOutputBuildingDto {
    return BuildingSchema.parse({
      buildingId: input.getBuildingId(),
      buildingName: input.getBuildingName(),
      buildingNameLowercase: input.getBuildingNameLowercase(),
      operator: input.getOperator(),
      operatorId: input.getOperatorId(),
      leaseType: input.getLeaseType(),
      address: input.getAddress(),
      addressLowercase: input.getAddressLowercase(),
      location: input.getLocation(),
      lat: input.getLat(),
      long: input.getLong(),
      amenities: input.getAmenities(),
      availableFrom: input.getAvailableFrom(),
      numOfDesksFrom: input.getNumOfDesksFrom(),
      numOfDesksTo: input.getNumOfDesksTo(),
      sizeFrom: input.getSizeFrom(),
      sizeTo: input.getSizeTo(),
      numOfSpaces: input.getNumOfSpaces(),
      transportation: input.getTransportation(),
      brochureUrl: input.getBrochureUrl(),
      websiteUrl: input.getWebsiteUrl(),
      overview: input.getOverview(),
      source: input.getSource(),
      externalId: input.getExternalId(),
      status: input.getStatus(),
      calculatedPricePerFtFrom: input.getCalculatedPricePerFtFrom(),
      calculatedPricePerFtTo: input.getCalculatedPricePerFtTo(),
      calculatedPricePerDeskFrom: input.getCalculatedPricePerDeskFrom(),
      calculatedPricePerDeskTo: input.getCalculatedPricePerDeskTo(),
      calculatedPricePerMonthFrom: input.getCalculatedPricePerMonthFrom(),
      calculatedPricePerMonthTo: input.getCalculatedPricePerMonthTo(),
      searchString: input.getSearchString(),
      amenitiesString: input.getAmenitiesString(),
      numOfKitchens: input.getNumOfKitchens(),
      numOfMeetingRooms: input.getNumOfMeetingRooms(),
      numOfBreakoutSpaces: input.getNumOfBreakoutSpaces(),
      floorplans: input.getFloorplans(),
      preferredSpace: input.getPreferredSpace(),
      thumbnailImageId: input.getThumbnailImageId(),
      generateReportMapStatus: input.getGenerateReportMapStatus(),
      generatedReportMapBucketName: input.getGeneratedReportMapBucketName(),
      generatedReportMapS3Key: input.getGeneratedReportMapS3Key(),
      generatedReportMapMimeType: input.getGeneratedReportMapMimeType(),
      createdBy: input.getCreatedBy(),
      updatedBy: input.getUpdatedBy(),
      created: input.getCreated(),
      updated: input.getUpdated(),
      buildingSpace: input.getBuildingSpace(),
      buildingImage: input.getBuildingImage(),
    });
  }

  async create(
    createBuildingDto: CreateInputBuildingDto,
  ): Promise<CreateOutputBuildingDto> {
    const parsedBuilding = CreateBuildingSchema.safeParse(createBuildingDto);
    if (!parsedBuilding.success) {
      throw new BadRequestException(parsedBuilding.error.issues);
    }

    const res = await this.buildingRepo.save(
      BuildingDetails.create({
        buildingName: parsedBuilding.data.buildingName,
        buildingNameLowercase: parsedBuilding.data.buildingNameLowercase,
        operator: parsedBuilding.data.operator,
        operatorId: parsedBuilding.data.operatorId,
        leaseType: parsedBuilding.data.leaseType,
        address: parsedBuilding.data.address,
        addressLowercase: parsedBuilding.data.addressLowercase,
        location: parsedBuilding.data.location,
        lat: parsedBuilding.data.lat,
        long: parsedBuilding.data.long,
        amenities: parsedBuilding.data.amenities,
        availableFrom: parsedBuilding.data.availableFrom,
        numOfDesksFrom: parsedBuilding.data.numOfDesksFrom,
        numOfDesksTo: parsedBuilding.data.numOfDesksTo,
        sizeFrom: parsedBuilding.data.sizeFrom,
        sizeTo: parsedBuilding.data.sizeTo,
        numOfSpaces: parsedBuilding.data.numOfSpaces,
        transportation: parsedBuilding.data.transportation,
        brochureUrl: parsedBuilding.data.brochureUrl,
        websiteUrl: parsedBuilding.data.websiteUrl,
        overview: parsedBuilding.data.overview,
        source: parsedBuilding.data.source,
        externalId: parsedBuilding.data.externalId,
        status: parsedBuilding.data.status,
        calculatedPricePerFtFrom: parsedBuilding.data.calculatedPricePerFtFrom,
        calculatedPricePerFtTo: parsedBuilding.data.calculatedPricePerFtTo,
        calculatedPricePerDeskFrom:
          parsedBuilding.data.calculatedPricePerDeskFrom,
        calculatedPricePerDeskTo: parsedBuilding.data.calculatedPricePerDeskTo,
        calculatedPricePerMonthFrom:
          parsedBuilding.data.calculatedPricePerMonthFrom,
        calculatedPricePerMonthTo:
          parsedBuilding.data.calculatedPricePerMonthTo,
        searchString: parsedBuilding.data.searchString,
        amenitiesString: parsedBuilding.data.amenitiesString,
        numOfKitchens: parsedBuilding.data.numOfKitchens,
        numOfMeetingRooms: parsedBuilding.data.numOfMeetingRooms,
        numOfBreakoutSpaces: parsedBuilding.data.numOfBreakoutSpaces,
        floorplans: parsedBuilding.data.floorplans,
        preferredSpace: parsedBuilding.data.preferredSpace,
        thumbnailImageId: parsedBuilding.data.thumbnailImageId,
        generateReportMapStatus: parsedBuilding.data.generateReportMapStatus,
        generatedReportMapBucketName:
          parsedBuilding.data.generatedReportMapBucketName,
        generatedReportMapS3Key: parsedBuilding.data.generatedReportMapS3Key,
        generatedReportMapMimeType:
          parsedBuilding.data.generatedReportMapMimeType,
        createdBy: parsedBuilding.data.createdBy,
        updatedBy: parsedBuilding.data.updatedBy,
        created: parsedBuilding.data.created,
        updated: parsedBuilding.data.updated,
        buildingSpace: parsedBuilding.data.buildingSpace,
        buildingImage: parsedBuilding.data.buildingImage,
      }),
    );

    return this.toDto(res);
  }

  async findAll(): Promise<CreateOutputBuildingDto[]> {
    const res = await this.buildingRepo.findAll();
    return res.map((building) => this.toDto(building));
  }

  async findById(id: string): Promise<CreateOutputBuildingDto | null> {
    const res = await this.buildingRepo.findById(id);
    if (!res) return null;
    return this.toDto(res);
  }

  async update(
    id: string,
    updateBuildingDto: UpdateBuildingDto,
  ): Promise<CreateOutputBuildingDto | null> {
    const parsedBuilding = UpdateBuildingSchema.safeParse(updateBuildingDto);
    if (!parsedBuilding.success) {
      throw new BadRequestException(parsedBuilding.error.issues);
    }

    const res = await this.buildingRepo.findById(id);

    if (!res) return null;

    res.update(parsedBuilding.data);

    const updatedBuilding = await this.buildingRepo.save(res);
    return this.toDto(updatedBuilding);
  }

  async delete(id: string) {
    await this.buildingRepo.deleteById(id);
  }
}
