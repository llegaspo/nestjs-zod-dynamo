import {
  BuildingModel,
  preloadBuilding,
  type BuildingProps,
} from './BuildingModel';

const MODEL_PATH = '/models/generic-building-tall.glb';

export function GenericBuildingTall(props: BuildingProps) {
  return <BuildingModel {...props} path={MODEL_PATH} scale={0.23} />;
}

preloadBuilding(MODEL_PATH);
