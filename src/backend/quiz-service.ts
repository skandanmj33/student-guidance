export function getQuizRecommendation(answers: string[]) {
    let recommendation = "General";

    if (answers.includes('math') || answers.includes('machines') || answers.includes('build')) {
        recommendation = "Engineering";
    } else if (answers.includes('biology') || answers.includes('health') || answers.includes('people')) {
        recommendation = "Medical";
    } else if (answers.includes('business') || answers.includes('money') || answers.includes('lead')) {
        recommendation = "Management";
    } else if (answers.includes('justice') || answers.includes('debate') || answers.includes('read')) {
        recommendation = "Law";
    } else if (answers.includes('country') || answers.includes('policy')) {
        recommendation = "Government";
    }

    return { recommendation };
}

export const quizQuestions = [
    {
        id: 1,
        question: "What subject do you enjoy the most?",
        options: [
            { value: "math", label: "Mathematics & Physics" },
            { value: "biology", label: "Biology & Chemistry" },
            { value: "business", label: "Economics & Accountancy" },
            { value: "justice", label: "History & Political Science" }
        ]
    },
    {
        id: 2,
        question: "What activity excites you?",
        options: [
            { value: "machines", label: "Understanding how machines work" },
            { value: "health", label: "Helping people with their health" },
            { value: "money", label: "Managing money or a team" },
            { value: "debate", label: "Debating current issues" }
        ]
    },
    {
        id: 3,
        question: "What is your dream job type?",
        options: [
            { value: "build", label: "Building software or bridges" },
            { value: "people", label: "Treating patients" },
            { value: "lead", label: "Leading a company" },
            { value: "read", label: "Fighting for justice in court" },
            { value: "country", label: "Serving the nation as an officer" }
        ]
    }
];

export function getQuizQuestions() {
    return quizQuestions;
}