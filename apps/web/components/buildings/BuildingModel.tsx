'use client';

import { Center, Clone, useGLTF } from '@react-three/drei';
import type { ThreeEvent } from '@react-three/fiber';

export type BuildingPosition = [number, number, number];
export type BuildingRotation = [number, number, number];

export type BuildingProps = {
  buildingId?: string;
  position: BuildingPosition;
  rotation?: BuildingRotation;
  onClick?: (event: ThreeEvent<MouseEvent>) => void;
};

type BuildingModelProps = BuildingProps & {
  path: string;
  scale: number;
};

export function BuildingModel({
  buildingId,
  path,
  position,
  rotation = [0, 0, 0],
  scale,
  onClick,
}: BuildingModelProps) {
  const { scene } = useGLTF(path);

  return (
    <group
      position={position}
      rotation={rotation}
      userData={{ buildingId }}
      onClick={onClick}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default';
      }}
    >
      <Center top>
        <Clone
          object={scene}
          scale={scale}
          castShadow
          receiveShadow
        />
      </Center>
    </group>
  );
}

export function preloadBuilding(path: string) {
  useGLTF.preload(path);
}
