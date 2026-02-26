"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Question {
    id: number;
    question: string;
    options: { value: string; label: string }[];
}

export default function Quiz() {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<string[]>([]);
    const [result, setResult] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchQuestions() {
            const res = await fetch('/api/quiz');
            const data = await res.json();
            setQuestions(data);
            setLoading(false);
        }
        fetchQuestions();
    }, []);

    const handleAnswer = (value: string) => {
        const newAnswers = [...answers, value];
        setAnswers(newAnswers);

        if (currentStep < questions.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            // Submit quiz
            submitQuiz(newAnswers);
        }
    };

    const submitQuiz = async (finalAnswers: string[]) => {
        setLoading(true);
        // basic logic for demo purposes, in real app this would call the POST endpoint
        // or aggregate the answers here if simple enough.
        // For now, let's just do a simple client-side check or mock request.

        // Simulating API call for recommendation
        let recommendation = "General Studies";
        if (finalAnswers.some(a => ['math', 'machines', 'build'].includes(a))) recommendation = "Engineering";
        else if (finalAnswers.some(a => ['biology', 'health', 'people'].includes(a))) recommendation = "Medical";
        else if (finalAnswers.some(a => ['business', 'money', 'lead'].includes(a))) recommendation = "Management";
        else if (finalAnswers.some(a => ['justice', 'debate', 'read'].includes(a))) recommendation = "Law";

        setTimeout(() => {
            setResult(recommendation);
            setLoading(false);
        }, 1000);
    };

    const resetQuiz = () => {
        setResult(null);
        setAnswers([]);
        setCurrentStep(0);
    };

    if (loading && questions.length === 0) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading...</div>;

    return (
        <div className="container" style={{ paddingTop: '8rem', paddingBottom: '4rem', maxWidth: '800px' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--primary)', textAlign: 'center' }}>Career Discovery Quiz</h1>
            <p style={{ textAlign: 'center', marginBottom: '3rem', color: '#94a3b8' }}>
                Answer a few questions to find the path that suits you best.
            </p>

            {result ? (
                <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>We Recommend:</h2>
                    <div style={{
                        fontSize: '3rem',
                        fontWeight: 700,
                        color: 'var(--accent)',
                        marginBottom: '2rem',
                        textTransform: 'uppercase'
                    }}>
                        {result}
                    </div>
                    <p style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>Based on your interests, you should explore exams in this field.</p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link href={`/exams?q=${result}`} className="btn btn-primary">
                            View {result} Exams
                        </Link>
                        <button onClick={resetQuiz} className="btn btn-secondary">
                            Retake Quiz
                        </button>
                    </div>
                </div>
            ) : (
                <div className="card" style={{ padding: '3rem' }}>
                    <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', color: '#94a3b8' }}>
                        <span>Question {currentStep + 1} of {questions.length}</span>
                        <span>{Math.round(((currentStep + 1) / questions.length) * 100)}% progress</span>
                    </div>

                    <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>{questions[currentStep]?.question}</h2>

                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {questions[currentStep]?.options.map((option) => (
                            <button
                                key={option.value}
                                onClick={() => handleAnswer(option.value)}
                                className="btn btn-secondary"
                                style={{
                                    justifyContent: 'flex-start',
                                    padding: '1.5rem',
                                    fontSize: '1.1rem',
                                    textAlign: 'left'
                                }}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
