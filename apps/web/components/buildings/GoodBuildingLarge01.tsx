import {
  BuildingModel,
  preloadBuilding,
  type BuildingProps,
} from './BuildingModel';

const MODEL_PATH = '/models/good-building-large-01.glb';

export function GoodBuildingLarge01(props: BuildingProps) {
  return <BuildingModel {...props} path={MODEL_PATH} scale={0.15} />;
}

preloadBuilding(MODEL_PATH);
