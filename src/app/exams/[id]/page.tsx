import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getExam } from '@/backend/exams-service';

export default async function ExamDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const exam = await getExam(id);

    if (!exam) {
        return (
            <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
                <h1>Exam Not Found</h1>
                <Link href="/exams" className="btn btn-primary" style={{ marginTop: '1rem' }}>Back to Exams</Link>
            </div>
        )
    }

    return (
        <div className="container" style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
            <Link href="/exams" style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'inline-block' }}>
                ← Back to all exams
            </Link>

            <div className="card" style={{ marginTop: '2rem', padding: '3rem', maxWidth: '800px', margin: '0 auto' }}>
                <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '2rem', marginBottom: '2rem' }}>
                    <span style={{
                        color: 'var(--accent)',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        fontSize: '0.875rem'
                    }}>
                        {exam.category}
                    </span>
                    <h1 style={{ fontSize: '3rem', margin: '0.5rem 0', color: 'var(--foreground)' }}>
                        {exam.name}
                    </h1>
                    <h2 style={{ fontSize: '1.5rem', color: '#94a3b8', fontWeight: 400 }}>
                        {exam.fullName}
                    </h2>
                </div>

                <section style={{ marginBottom: '2.5rem' }}>
                    <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Description</h3>
                    <p style={{ fontSize: '1.1rem', lineHeight: 1.8 }}>{exam.description}</p>
                </section>

                <section style={{ marginBottom: '2.5rem' }}>
                    <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Syllabus Coverage</h3>
                    <p style={{ fontSize: '1.1rem', lineHeight: 1.8 }}>{exam.syllabus}</p>
                </section>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
                    <div style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', padding: '1.5rem', borderRadius: '1rem' }}>
                        <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Important Dates</h4>
                        <p style={{ fontWeight: 600 }}>{exam.dates}</p>
                    </div>
                    <div style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', padding: '1.5rem', borderRadius: '1rem' }}>
                        <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>Preparation Tip</h4>
                        <p style={{ fontWeight: 600 }}>{exam.preparation}</p>
                    </div>
                </div>

                <div style={{ textAlign: 'center' }}>
                    <button className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
                        Download Syllabus PDF
                    </button>
                </div>
            </div>
        </div>
    );
}
