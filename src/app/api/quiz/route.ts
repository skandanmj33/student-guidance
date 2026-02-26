import { NextResponse } from 'next/server';
import { postQuizHandler, getQuizHandler } from '@/backend/api-handlers/quiz-handler';

export async function POST(request: Request) {
    return postQuizHandler(request);
}

export async function GET() {
    return getQuizHandler();
}
