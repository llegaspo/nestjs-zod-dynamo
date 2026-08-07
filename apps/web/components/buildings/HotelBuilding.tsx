import {
  BuildingModel,
  preloadBuilding,
  type BuildingProps,
} from './BuildingModel';

const MODEL_PATH = '/models/hotel-building.glb';

export function HotelBuilding(props: BuildingProps) {
  return <BuildingModel {...props} path={MODEL_PATH} scale={0.2} />;
}

preloadBuilding(MODEL_PATH);
