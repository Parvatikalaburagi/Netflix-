import { useNavigate } from 'react-router-dom';

const Subscription = () => {
    const navigate = useNavigate();

    const plans = [
        { name: 'Mobile', price: '₹149', resolution: '480p', quality: 'Good', devices: 'Phone & Tablet', color: '#555' },
        { name: 'Basic', price: '₹199', resolution: '720p', quality: 'Good', devices: 'Phone, Tablet, Computer, TV', color: '#1565c0' },
        { name: 'Standard', price: '₹499', resolution: '1080p', quality: 'Better', devices: 'Phone, Tablet, Computer, TV', color: '#6a1b9a' },
        { name: 'Premium', price: '₹649', resolution: '4K+HDR', quality: 'Best', devices: 'Phone, Tablet, Computer, TV', color: '#E50914' }
    ];

    const handleSubscribe = (plan) => {
        navigate('/payment', { state: { plan: { name: plan.name, price: plan.price } } });
    };

    return (
        <div style={{ backgroundColor: '#141414', minHeight: '100vh', color: 'white', paddingBottom: '60px' }}>
            <div style={{ borderBottom: '1px solid #333', padding: '20px 4%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#E50914', fontSize: '2rem', fontWeight: 'bold' }}>NETFLIX</span>
                <button onClick={() => navigate('/')} style={{ fontWeight: 'bold', fontSize: '15px', background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>Sign Out</button>
            </div>

            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
                <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <h2 style={{ fontSize: '2.2rem', marginBottom: '12px' }}>Choose Your Plan</h2>
                    <ul style={{ listStyle: 'none', padding: 0, color: '#aaa', fontSize: '1.05rem', lineHeight: 2 }}>
                        <li>✓ Watch all you want. Ad-free.</li>
                        <li>✓ K-Dramas, Bollywood, Hollywood, Web Series & more.</li>
                        <li>✓ Change or cancel your plan anytime.</li>
                    </ul>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
                    {plans.map((plan) => (
                        <div key={plan.name} style={{
                            borderRadius: '10px',
                            overflow: 'hidden',
                            border: '1px solid #333',
                            display: 'flex', flexDirection: 'column',
                            backgroundColor: '#1a1a1a',
                            transition: 'transform 0.2s, box-shadow 0.2s'
                        }}
                            onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 8px 30px ${plan.color}44`; }}
                            onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                            <div style={{ backgroundColor: plan.color, padding: '20px', textAlign: 'center' }}>
                                <div style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>{plan.name}</div>
                            </div>
                            <div style={{ padding: '24px', flex: 1 }}>
                                <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '20px' }}>
                                    {plan.price}<span style={{ fontSize: '14px', color: '#aaa', fontWeight: 'normal' }}>/month</span>
                                </div>
                                <div style={{ color: '#ccc', fontSize: '14px', lineHeight: 2.2 }}>
                                    <div>📺 Video Quality: <strong>{plan.quality}</strong></div>
                                    <div>🎬 Resolution: <strong>{plan.resolution}</strong></div>
                                    <div style={{ fontSize: '12px', color: '#aaa', marginTop: '4px' }}>Devices: {plan.devices}</div>
                                </div>
                            </div>
                            <div style={{ padding: '0 24px 24px' }}>
                                <button
                                    onClick={() => handleSubscribe(plan)}
                                    style={{
                                        width: '100%', padding: '13px', backgroundColor: plan.color,
                                        color: 'white', border: 'none', borderRadius: '6px',
                                        fontSize: '15px', fontWeight: 'bold', cursor: 'pointer'
                                    }}
                                >
                                    Get {plan.name} →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Subscription;
