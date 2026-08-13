import { NextResponse } from 'next/server';

import { ApiResponses } from '@/lib/api-responses';

export async function GET() {
  return ApiResponses.success({
    status: 'healthy',
    service: 'nextjs-fullstack-api',
    version: '1.0.0',
  });
}
