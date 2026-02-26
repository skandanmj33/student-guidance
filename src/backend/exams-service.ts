import { exams, getExam as dbGetExam } from '@/database/exams-database';

export function getExams(query?: string) {
    if (query) {
        const lowerQuery = query.toLowerCase();
        return exams.filter(exam =>
            exam.name.toLowerCase().includes(lowerQuery) ||
            exam.fullName.toLowerCase().includes(lowerQuery) ||
            exam.category.toLowerCase().includes(lowerQuery)
        );
    }
    return exams;
}

export function getExam(id: string) {
    return dbGetExam(id);
}

export function getRecentExams() {
    return exams.slice(0, 3);
}