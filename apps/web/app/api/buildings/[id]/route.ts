import { proxyToNest } from '@/lib/nest-api';

type BuildingRouteContext = {
  params: Promise<{ id: string }>;
};

async function buildingPath(context: BuildingRouteContext) {
  const { id } = await context.params;
  return `/buildings/${encodeURIComponent(id)}`;
}

export async function GET(request: Request, context: BuildingRouteContext) {
  return proxyToNest(request, await buildingPath(context));
}

export async function PATCH(request: Request, context: BuildingRouteContext) {
  return proxyToNest(request, await buildingPath(context));
}

export async function DELETE(request: Request, context: BuildingRouteContext) {
  return proxyToNest(request, await buildingPath(context));
}
