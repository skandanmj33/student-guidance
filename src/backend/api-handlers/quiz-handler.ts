import { NextResponse } from 'next/server';
import { getQuizRecommendation, getQuizQuestions } from '@/backend/quiz-service';

export async function postQuizHandler(request: Request) {
    const body = await request.json();
    const { answers } = body;

    const result = getQuizRecommendation(answers);
    return NextResponse.json(result);
}

export async function getQuizHandler() {
    const questions = getQuizQuestions();
    return NextResponse.json(questions);
}
