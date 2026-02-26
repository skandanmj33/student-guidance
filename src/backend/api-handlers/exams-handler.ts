import { NextResponse } from 'next/server';
import { getExams } from '@/backend/exams-service';

export async function getExamsHandler(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    const exams = getExams(query || undefined);
    return NextResponse.json(exams);
}
