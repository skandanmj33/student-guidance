
import Link from 'next/link';
import Search from '@/frontend/ui-components/Search';
import ExamCard from '@/frontend/ui-components/ExamCard';
import { getExams } from '@/backend/exams-service';

interface PageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Exams(props: PageProps) {
    const searchParams = await props.searchParams;
    const query = typeof searchParams.q === 'string' ? searchParams.q : '';

    // Filter exams based on search query
    const filteredExams = getExams(query);

    return (
        <div className="container" style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
            <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--primary)' }}>Find Your Exam</h1>
                <p style={{ fontSize: '1.2rem', color: '#94a3b8', marginBottom: '2rem' }}>
                    Explore entrance exams for various streams and kickstart your journey.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    {/* Pass initial query to Search component */}
                    <Search initialQuery={query} placeholder="Search by name, category (e.g. Engineering)..." />
                </div>
            </div>

            {filteredExams.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>
                    <h2>No exams found.</h2>
                    <p>Try searching for something else or view all exams.</p>
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {filteredExams.map(exam => (
                        <ExamCard key={exam.id} exam={exam} />
                    ))}
                </div>
            )}

            <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                <Link href="/" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
                    ← Back to Home
                </Link>
            </div>
        </div>
    );
}
