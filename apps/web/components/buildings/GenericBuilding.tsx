import {
  BuildingModel,
  preloadBuilding,
  type BuildingProps,
} from './BuildingModel';

const MODEL_PATH = '/models/generic-building.glb';

export function GenericBuilding(props: BuildingProps) {
  return <BuildingModel {...props} path={MODEL_PATH} scale={0.49} />;
}

preloadBuilding(MODEL_PATH);
