'use client';

import { OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  BuildingCameraController,
  type BuildingCameraTarget,
  type OrbitControlsInstance,
} from './BuildingCameraController';
import { GenericBuilding } from './buildings/GenericBuilding';
import { GenericBuilding01 } from './buildings/GenericBuilding01';
import { GenericBuildingLarge } from './buildings/GenericBuildingLarge';
import { GenericBuildingMedium } from './buildings/GenericBuildingMedium';
import { GenericBuildingSmall } from './buildings/GenericBuildingSmall';
import { GenericBuildingTall } from './buildings/GenericBuildingTall';
import { GoodBuildingLarge01 } from './buildings/GoodBuildingLarge01';
import { HotelBuilding } from './buildings/HotelBuilding';
import type {
  BuildingPosition,
  BuildingProps,
} from './buildings/BuildingModel';
import {
  CITY_GRID_COLUMNS,
  CITY_GRID_ROWS,
  CITY_GROUND_SIZE,
  CITY_PLOT_SPACING,
  getBuildingModelLabel,
  type BuildingModelType,
  type SceneBuildingData,
} from '@/lib/city-buildings';

type BuildingType = {
  Building: ComponentType<BuildingProps>;
  height: number;
};

const BUILDING_TYPES: Record<BuildingModelType, BuildingType> = {
  generic: { Building: GenericBuilding, height: 12 },
  'generic-01': { Building: GenericBuilding01, height: 4.3 },
  large: { Building: GenericBuildingLarge, height: 3.9 },
  medium: { Building: GenericBuildingMedium, height: 3.4 },
  small: { Building: GenericBuildingSmall, height: 4.5 },
  tall: { Building: GenericBuildingTall, height: 10.9 },
  grand: { Building: GoodBuildingLarge01, height: 2.9 },
  hotel: { Building: HotelBuilding, height: 2.5 },
};

const GROUND_THICKNESS = 0.5;
const BUILDING_GROUND_OFFSET = 0.03;
const BUILDING_FOOTPRINT = 4.3;

type BuildingPlacement = BuildingCameraTarget & {
  Building: ComponentType<BuildingProps>;
  buildingType: BuildingModelType;
  modelLabel: string;
  plotIndex: number;
};

export type SceneBuildingSelection = {
  buildingId: string;
  buildingType: BuildingModelType;
  modelLabel: string;
  plotIndex: number;
};

type SceneProps = {
  buildings: SceneBuildingData[];
  onBuildingSelect: (selection: SceneBuildingSelection | null) => void;
  selectedBuildingId: string | null;
};

function seededRandom(seed: number) {
  let state = seed >>> 0;

  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4_294_967_296;
  };
}

function createPlotPositions() {
  const cells: BuildingPosition[] = [];

  for (let row = 0; row < CITY_GRID_ROWS; row += 1) {
    for (let column = 0; column < CITY_GRID_COLUMNS; column += 1) {
      cells.push([
        (column - (CITY_GRID_COLUMNS - 1) / 2) * CITY_PLOT_SPACING,
        BUILDING_GROUND_OFFSET,
        (row - (CITY_GRID_ROWS - 1) / 2) * CITY_PLOT_SPACING,
      ]);
    }
  }

  const random = seededRandom(20_260_719);
  for (let index = cells.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [cells[index], cells[swapIndex]] = [cells[swapIndex], cells[index]];
  }

  return cells;
}

const PLOT_POSITIONS = createPlotPositions();

function createBuildingPlacements(
  buildings: SceneBuildingData[],
): BuildingPlacement[] {
  return buildings.flatMap(({ buildingId, buildingType, plotIndex }) => {
    const position = PLOT_POSITIONS[plotIndex];
    if (!position) return [];

    const { Building, height } = BUILDING_TYPES[buildingType];
    const rotationRandom = seededRandom(20_260_719 + plotIndex * 101);

    return [
      {
        id: buildingId,
        Building,
        buildingType,
        modelLabel: getBuildingModelLabel(buildingType),
        plotIndex,
        position,
        rotation: [
          0,
          Math.floor(rotationRandom() * 4) * (Math.PI / 2),
          0,
        ],
        height,
        width: BUILDING_FOOTPRINT,
        viewDistance: Math.max(6, height * 1.35),
      },
    ];
  });
}

export default function Scene({
  buildings,
  onBuildingSelect,
  selectedBuildingId,
}: SceneProps) {
  const controlsRef = useRef<OrbitControlsInstance>(null);
  const pointerStart = useRef({ x: 0, y: 0 });
  const [cameraResetKey, setCameraResetKey] = useState(0);
  const placements = useMemo(
    () => createBuildingPlacements(buildings),
    [buildings],
  );
  const selectedBuilding =
    placements.find(({ id }) => id === selectedBuildingId) ?? null;
  const minimumCameraDistance = selectedBuilding
    ? Math.max(3.5, selectedBuilding.height * 0.65)
    : 18;

  const resetToOverview = useCallback(() => {
    onBuildingSelect(null);
    setCameraResetKey((current) => current + 1);
  }, [onBuildingSelect]);

  const resetFromPointer = useCallback(
    (event: { clientX: number; clientY: number; delta?: number }) => {
      const distance =
        typeof event.delta === 'number'
          ? event.delta
          : Math.hypot(
              event.clientX - pointerStart.current.x,
              event.clientY - pointerStart.current.y,
            );

      if (distance <= 4) resetToOverview();
    },
    [resetToOverview],
  );

  const rememberPointerStart = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      pointerStart.current = { x: event.clientX, y: event.clientY };
    },
    [],
  );

  useEffect(() => {
    const resetCamera = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;

      resetToOverview();
    };

    window.addEventListener('keydown', resetCamera);
    return () => window.removeEventListener('keydown', resetCamera);
  }, [resetToOverview]);

  return (
    <div className="h-full w-full" onPointerDownCapture={rememberPointerStart}>
      <Canvas
        shadows
        camera={{ position: [45, 38, 48], fov: 45 }}
        onPointerMissed={resetFromPointer}
      >
        <BuildingCameraController
          buildings={placements}
          controlsRef={controlsRef}
          resetKey={cameraResetKey}
          target={selectedBuilding}
        />

        <ambientLight intensity={1.5} />
        <directionalLight
          castShadow
          position={[24, 38, 20]}
          intensity={2.5}
          shadow-camera-left={-36}
          shadow-camera-right={36}
          shadow-camera-top={36}
          shadow-camera-bottom={-36}
        />

        <mesh
          position={[0, -GROUND_THICKNESS / 2, 0]}
          receiveShadow
          onClick={resetFromPointer}
        >
          <boxGeometry
            args={[CITY_GROUND_SIZE, GROUND_THICKNESS, CITY_GROUND_SIZE]}
          />
          <meshStandardMaterial color="#8b9198" roughness={0.9} />
        </mesh>

        <Suspense fallback={null}>
          {placements.map(
            ({
              id,
              Building,
              buildingType,
              modelLabel,
              plotIndex,
              position,
              rotation,
            }) => (
              <Building
                key={id}
                buildingId={id}
                position={position}
                rotation={rotation}
                onClick={(event) => {
                  event.stopPropagation();
                  onBuildingSelect({
                    buildingId: id,
                    buildingType,
                    modelLabel,
                    plotIndex,
                  });
                }}
              />
            ),
          )}
        </Suspense>

        <gridHelper
          args={[CITY_GROUND_SIZE, CITY_GROUND_SIZE]}
          position={[0, 0.01, 0]}
        />
        <OrbitControls
          ref={controlsRef}
          makeDefault
          enableDamping
          enablePan
          screenSpacePanning={false}
          minDistance={minimumCameraDistance}
          maxDistance={110}
          minPolarAngle={0.1}
          maxPolarAngle={Math.PI / 2 - 0.1}
        />
      </Canvas>
    </div>
  );
}
