import {
  BuildingModel,
  preloadBuilding,
  type BuildingProps,
} from './BuildingModel';

const MODEL_PATH = '/models/generic-building-medium.glb';

export function GenericBuildingMedium(props: BuildingProps) {
  return <BuildingModel {...props} path={MODEL_PATH} scale={0.21} />;
}

preloadBuilding(MODEL_PATH);
