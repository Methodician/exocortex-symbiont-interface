export default function AdminPage() {
    return (
        <div style={{ padding: '4rem', color: 'var(--text-primary)' }}>
            <h1>Symbiont Admin Kernel</h1>
            <p style={{ color: 'var(--text-secondary)' }}>System configuration and diagnostics.</p>

            <div style={{ marginTop: '2rem', display: 'grid', gap: '1rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h3>Gardener Status</h3>
                    <p>Online. Last prune: Never.</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h3>User Trust Gradient</h3>
                    <p>Level 0: Restricted</p>
                </div>
            </div>
        </div>
    );
}
