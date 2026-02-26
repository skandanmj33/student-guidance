import Link from 'next/link';

export default function Header() {
    return (
        <header style={{
            borderBottom: '1px solid var(--border)',
            padding: '1.5rem 0',
            backgroundColor: 'var(--background)',
            position: 'sticky',
            top: 0,
            zIndex: 50
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--foreground)' }}>
                    Student<span style={{ color: 'var(--primary)' }}>Guide</span>
                </Link>

                <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link href="/exams" style={{ color: '#94a3b8', fontWeight: 500, transition: 'color 0.2s' }} className="nav-link">
                        Exams
                    </Link>
                    <Link href="/quiz" style={{ color: '#94a3b8', fontWeight: 500, transition: 'color 0.2s' }} className="nav-link">
                        Career Quiz
                    </Link>
                    <Link href="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem' }}>
                        For Students
                    </Link>
                </nav>
            </div>
            <style>{`
        .nav-link:hover {
            color: var(--primary) !important;
        }
      `}</style>
        </header>
    );
}
