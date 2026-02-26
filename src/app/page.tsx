
import Link from 'next/link';
import Search from '@/frontend/ui-components/Search';
import ExamCard from '@/frontend/ui-components/ExamCard';
import { getRecentExams } from '@/backend/exams-service';

export default async function Home() {
  const recentExams = await getRecentExams();

  return (
    <main>
      {/* Hero Section */}
      <section style={{
        paddingTop: '8rem',
        paddingBottom: '6rem',
        textAlign: 'center',
        background: 'linear-gradient(180deg, rgba(15,23,42,1) 0%, rgba(30,41,59,1) 100%)'
      }}>
        <div className="container animate-fade-in">
          <h1 style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Unlock Your <span style={{ color: 'var(--accent)' }}>Future</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#94a3b8', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            Discover the right entrance exams and career paths tailored for your success. Start your journey today.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <Search />
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
            <Link href="/quiz" className="btn btn-accent" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Take Career Quiz
            </Link>
            <Link href="/exams" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Browse All Exams
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '6rem 0', backgroundColor: 'var(--background)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '2.5rem' }}>Why Choose Us?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
              <h3 style={{ color: 'var(--primary)' }}>Personalized Guidance</h3>
              <p>Get exam recommendations based on your unique interests and strengths.</p>
            </div>
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📚</div>
              <h3 style={{ color: 'var(--primary)' }}>Comprehensive Details</h3>
              <p>Access syllabus, dates, and preparation tips all in one place.</p>
            </div>
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
              <h3 style={{ color: 'var(--primary)' }}>Future Ready</h3>
              <p>Stay updated with the latest trends in higher education and careers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Exams Section */}
      <section style={{ padding: '6rem 0', backgroundColor: 'var(--secondary)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', margin: 0 }}>Popular Exams</h2>
            <Link href="/exams" style={{ color: 'var(--primary)', fontWeight: 600 }}>View All →</Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {recentExams.map((exam: any) => (
              <ExamCard key={exam.id} exam={exam} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
