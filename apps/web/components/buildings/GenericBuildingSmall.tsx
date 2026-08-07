import {
  BuildingModel,
  preloadBuilding,
  type BuildingProps,
} from './BuildingModel';

const MODEL_PATH = '/models/generic-building-small.glb';

export function GenericBuildingSmall(props: BuildingProps) {
  return <BuildingModel {...props} path={MODEL_PATH} scale={0.4} />;
}

preloadBuilding(MODEL_PATH);
