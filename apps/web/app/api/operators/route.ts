import { proxyToNest } from '@/lib/nest-api';

export function GET(request: Request) {
  return proxyToNest(request, '/operators');
}

export function POST(request: Request) {
  return proxyToNest(request, '/operators');
}
