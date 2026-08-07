'use client';

import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import {
  useEffect,
  useMemo,
  useRef,
  type ComponentRef,
  type RefObject,
} from 'react';
import type {
  BuildingPosition,
  BuildingRotation,
} from './buildings/BuildingModel';

export type BuildingCameraTarget = {
  id: string;
  position: BuildingPosition;
  rotation: BuildingRotation;
  height: number;
  width: number;
  viewDistance: number;
};

type BuildingCameraControllerProps = {
  buildings: BuildingCameraTarget[];
  controlsRef: RefObject<OrbitControlsInstance | null>;
  resetKey: number;
  target: BuildingCameraTarget | null;
};

export type OrbitControlsInstance = ComponentRef<typeof OrbitControls>;

const OVERVIEW_CAMERA_POSITION = [45, 38, 48] as const;
const OVERVIEW_CONTROLS_TARGET = [0, 0, 0] as const;

export function BuildingCameraController({
  buildings,
  controlsRef,
  resetKey,
  target,
}: BuildingCameraControllerProps) {
  const { camera, scene, size } = useThree();
  const transitionActive = useRef(true);
  const currentViewOffset = useRef(0);

  const destination = useMemo(() => {
    if (!target) {
      return {
        cameraPosition: camera.position
          .clone()
          .set(...OVERVIEW_CAMERA_POSITION),
        controlsTarget: camera.position
          .clone()
          .set(...OVERVIEW_CONTROLS_TARGET),
      };
    }

    const controlsTarget = camera.position.clone().set(...target.position);
    controlsTarget.y += target.height / 2;

    const worldUp = camera.up.clone().set(0, 1, 0);
    const buildingFront = camera.position
      .clone()
      .set(0, 0, 1)
      .applyAxisAngle(worldUp, target.rotation[1])
      .normalize();

    const cameraPosition = controlsTarget
      .clone()
      .addScaledVector(buildingFront, target.viewDistance);

    cameraPosition.y += Math.min(target.height * 0.12, 2);

    return { cameraPosition, controlsTarget };
  }, [camera, target]);

  useEffect(() => {
    transitionActive.current = true;
  }, [resetKey, target?.id]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    const stopCameraTransition = () => {
      transitionActive.current = false;
    };

    controls.addEventListener('start', stopCameraTransition);
    return () => controls.removeEventListener('start', stopCameraTransition);
  }, [controlsRef]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;

    if (!controls || camera.type !== 'PerspectiveCamera') return;

    const perspectiveCamera = camera as typeof camera & {
      clearViewOffset: () => void;
      setViewOffset: (
        fullWidth: number,
        fullHeight: number,
        offsetX: number,
        offsetY: number,
        width: number,
        height: number,
      ) => void;
    };

    const destinationOffset = target ? -size.width * 0.22 : 0;
    const offsetAlpha = 1 - Math.exp(-5 * delta);
    currentViewOffset.current +=
      (destinationOffset - currentViewOffset.current) * offsetAlpha;

    if (!target && Math.abs(currentViewOffset.current) < 0.1) {
      currentViewOffset.current = 0;
      perspectiveCamera.clearViewOffset();
    } else {
      perspectiveCamera.setViewOffset(
        size.width,
        size.height,
        currentViewOffset.current,
        0,
        size.width,
        size.height,
      );
    }

    if (transitionActive.current) {
      const alpha = 1 - Math.exp(-4 * delta);
      camera.position.lerp(destination.cameraPosition, alpha);
      controls.target.lerp(destination.controlsTarget, alpha);
      controls.update();

      const cameraArrived =
        camera.position.distanceToSquared(destination.cameraPosition) < 0.001;
      const targetArrived =
        controls.target.distanceToSquared(destination.controlsTarget) < 0.001;

      if (cameraArrived && targetArrived) {
        camera.position.copy(destination.cameraPosition);
        controls.target.copy(destination.controlsTarget);
        controls.update();
        transitionActive.current = false;
      }
    }

    const buildingGroups = new Map<
      string,
      (typeof scene.children)[number]
    >();

    scene.traverse((object) => {
      const buildingId = object.userData.buildingId;

      if (typeof buildingId === 'string') {
        buildingGroups.set(buildingId, object);
      }
    });

    buildingGroups.forEach((group) => {
      group.visible = true;
    });

    if (!target) return;

    const targetCenter = {
      x: target.position[0],
      y: target.position[1] + target.height / 2,
      z: target.position[2],
    };
    const sightline = {
      x: targetCenter.x - camera.position.x,
      y: targetCenter.y - camera.position.y,
      z: targetCenter.z - camera.position.z,
    };

    const sightlineIntersectsBuilding = (building: BuildingCameraTarget) => {
      const halfWidth = building.width / 2;
      const bounds = [
        {
          origin: camera.position.x,
          direction: sightline.x,
          minimum: building.position[0] - halfWidth,
          maximum: building.position[0] + halfWidth,
        },
        {
          origin: camera.position.y,
          direction: sightline.y,
          minimum: building.position[1],
          maximum: building.position[1] + building.height,
        },
        {
          origin: camera.position.z,
          direction: sightline.z,
          minimum: building.position[2] - halfWidth,
          maximum: building.position[2] + halfWidth,
        },
      ];
      let entryPoint = 0;
      let exitPoint = 1;

      for (const { origin, direction, minimum, maximum } of bounds) {
        if (Math.abs(direction) < 0.000_001) {
          if (origin < minimum || origin > maximum) return false;
          continue;
        }

        let firstIntersection = (minimum - origin) / direction;
        let secondIntersection = (maximum - origin) / direction;

        if (firstIntersection > secondIntersection) {
          [firstIntersection, secondIntersection] = [
            secondIntersection,
            firstIntersection,
          ];
        }

        entryPoint = Math.max(entryPoint, firstIntersection);
        exitPoint = Math.min(exitPoint, secondIntersection);

        if (entryPoint > exitPoint) return false;
      }

      return exitPoint >= 0 && entryPoint <= 1;
    };

    for (const building of buildings) {
      if (building.id === target.id) continue;

      const group = buildingGroups.get(building.id);
      if (!group) continue;

      if (sightlineIntersectsBuilding(building)) {
        group.visible = false;
      }
    }
  });

  return null;
}
