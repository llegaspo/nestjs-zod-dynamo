import type { BuildingRecord } from './buildings';

export const BUILDING_MODEL_TYPES = [
  { value: 'generic', label: 'Office tower' },
  { value: 'generic-01', label: 'Office block' },
  { value: 'large', label: 'Large office' },
  { value: 'medium', label: 'Medium office' },
  { value: 'small', label: 'Small office' },
  { value: 'tall', label: 'Tall tower' },
  { value: 'grand', label: 'Grand office' },
  { value: 'hotel', label: 'Hotel' },
] as const;

export type BuildingModelType = (typeof BUILDING_MODEL_TYPES)[number]['value'];

export type SceneBuildingData = {
  buildingId: string;
  buildingType: BuildingModelType;
  plotIndex: number;
};

export const CITY_GRID_COLUMNS = 8;
export const CITY_GRID_ROWS = 8;
export const CITY_CAPACITY = CITY_GRID_COLUMNS * CITY_GRID_ROWS;
export const CITY_GROUND_SIZE = 64;
export const CITY_PLOT_SPACING = 7;

const CITY_EXTERNAL_ID_PREFIX = 'city-building';
const MODEL_VALUES = new Set<string>(
  BUILDING_MODEL_TYPES.map(({ value }) => value),
);

function hashString(value: string) {
  let hash = 2_166_136_261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16_777_619);
  }
  return hash >>> 0;
}

function fallbackBuildingType(value: string): BuildingModelType {
  return BUILDING_MODEL_TYPES[hashString(value) % BUILDING_MODEL_TYPES.length]
    .value;
}

export function getBuildingModelLabel(buildingType: BuildingModelType) {
  return (
    BUILDING_MODEL_TYPES.find(({ value }) => value === buildingType)?.label ??
    'Building'
  );
}

export function createCityExternalId(
  plotIndex: number,
  buildingType: BuildingModelType,
) {
  return `${CITY_EXTERNAL_ID_PREFIX}:${plotIndex}:${buildingType}`;
}

export function parseCityExternalId(externalId: string) {
  const currentMatch = externalId.match(/^city-building:(\d+):([a-z0-9-]+)$/);

  if (currentMatch) {
    const plotIndex = Number(currentMatch[1]);
    const buildingType = currentMatch[2];
    if (
      Number.isInteger(plotIndex) &&
      plotIndex >= 0 &&
      plotIndex < CITY_CAPACITY &&
      MODEL_VALUES.has(buildingType)
    ) {
      return {
        plotIndex,
        buildingType: buildingType as BuildingModelType,
      };
    }
  }

  return null;
}

export function assignCityBuildings(
  buildings: BuildingRecord[],
): SceneBuildingData[] {
  const usedPlots = new Set<number>();
  const orderedBuildings = [...buildings].sort((left, right) =>
    left.buildingId.localeCompare(right.buildingId),
  );

  return orderedBuildings.map((building) => {
    const parsed = parseCityExternalId(building.externalId);
    let plotIndex = parsed?.plotIndex;

    if (plotIndex === undefined || usedPlots.has(plotIndex)) {
      const startingPlot = hashString(building.buildingId) % CITY_CAPACITY;
      plotIndex = Array.from(
        { length: CITY_CAPACITY },
        (_, offset) => (startingPlot + offset) % CITY_CAPACITY,
      ).find((candidate) => !usedPlots.has(candidate));
    }

    if (plotIndex === undefined) {
      throw new Error('City is full');
    }

    usedPlots.add(plotIndex);
    return {
      buildingId: building.buildingId,
      buildingType:
        parsed?.buildingType ?? fallbackBuildingType(building.buildingId),
      plotIndex,
    };
  });
}

export function findNextFreePlot(buildings: SceneBuildingData[]) {
  const usedPlots = new Set(buildings.map(({ plotIndex }) => plotIndex));
  for (let plotIndex = 0; plotIndex < CITY_CAPACITY; plotIndex += 1) {
    if (!usedPlots.has(plotIndex)) return plotIndex;
  }
  return null;
}
