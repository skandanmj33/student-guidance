import { NextResponse } from 'next/server';
import { getExamsHandler } from '@/backend/api-handlers/exams-handler';

export async function GET(request: Request) {
    return getExamsHandler(request);
}
