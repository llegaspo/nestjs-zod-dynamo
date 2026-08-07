import {
  BuildingModel,
  preloadBuilding,
  type BuildingProps,
} from './BuildingModel';

const MODEL_PATH = '/models/generic-building-large.glb';

export function GenericBuildingLarge(props: BuildingProps) {
  return <BuildingModel {...props} path={MODEL_PATH} scale={0.17} />;
}

preloadBuilding(MODEL_PATH);
