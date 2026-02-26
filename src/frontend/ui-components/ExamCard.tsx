import Link from 'next/link';

interface Exam {
    id: string;
    name: string;
    fullName: string;
    category: string;
    description: string;
}

export default function ExamCard({ exam }: { exam: Exam }) {
    return (
        <Link href={`/exams/${exam.id}`} className="card" style={{ textDecoration: 'none', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <h3 style={{ color: 'var(--primary)', margin: 0 }}>{exam.name}</h3>
                    <span style={{
                        fontSize: '0.75rem',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        color: 'var(--primary)',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '999px',
                        border: '1px solid rgba(59, 130, 246, 0.2)'
                    }}>
                        {exam.category}
                    </span>
                </div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--secondary-foreground)', marginBottom: '1rem', fontWeight: 500 }}>{exam.fullName}</h4>
                <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.5 }}>
                    {exam.description.length > 80 ? exam.description.substring(0, 80) + '...' : exam.description}
                </p>
            </div>
            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--accent)' }}>View Details →</span>
            </div>
        </Link>
    );
}
