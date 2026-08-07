import { proxyToNest } from '@/lib/nest-api';

export function GET(request: Request) {
  return proxyToNest(request, '/users');
}

export function POST(request: Request) {
  return proxyToNest(request, '/users');
}
