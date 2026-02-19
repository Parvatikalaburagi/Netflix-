import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const plan = location.state?.plan || { name: 'Standard', price: '₹499' };

    const [form, setForm] = useState({ name: '', card: '', expiry: '', cvv: '', upi: '' });
    const [method, setMethod] = useState('card'); // 'card' | 'upi' | 'netbanking'
    const [processing, setProcessing] = useState(false);
    const [success, setSuccess] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        let val = e.target.value;
        if (e.target.name === 'card') val = val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
        if (e.target.name === 'expiry') val = val.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2');
        if (e.target.name === 'cvv') val = val.replace(/\D/g, '').slice(0, 3);
        setForm(prev => ({ ...prev, [e.target.name]: val }));
    };

    const validate = () => {
        const errs = {};
        if (method === 'card') {
            if (!form.name.trim()) errs.name = 'Name is required';
            if (form.card.replace(/\s/g, '').length < 16) errs.card = 'Enter valid 16-digit card number';
            if (form.expiry.length < 5) errs.expiry = 'Enter valid MM/YY';
            if (form.cvv.length < 3) errs.cvv = 'Enter 3-digit CVV';
        } else if (method === 'upi') {
            if (!form.upi.includes('@')) errs.upi = 'Enter valid UPI ID (e.g. name@upi)';
        }
        return errs;
    };

    const handlePay = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setProcessing(true);
        setTimeout(() => {
            setProcessing(false);
            setSuccess(true);
            setTimeout(() => navigate('/dashboard'), 3500);
        }, 2500);
    };

    const inp = (extra = {}) => ({
        style: {
            width: '100%', padding: '13px 16px', borderRadius: '6px',
            border: '1px solid #444', backgroundColor: '#222', color: 'white',
            fontSize: '15px', outline: 'none', boxSizing: 'border-box', ...extra
        }
    });

    if (success) return (
        <div style={{ backgroundColor: '#141414', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: 'white' }}>
            <div style={{ fontSize: '80px' }}>✅</div>
            <h1 style={{ color: '#46d369', marginTop: '20px' }}>Payment Successful!</h1>
            <p style={{ color: '#aaa', fontSize: '1.1rem' }}>Welcome to Netflix <strong>{plan.name}</strong> plan.</p>
            <p style={{ color: '#666', marginTop: '10px' }}>Redirecting to dashboard...</p>
        </div>
    );

    return (
        <div style={{ backgroundColor: '#141414', minHeight: '100vh', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 16px' }}>
            <div style={{ color: '#E50914', fontSize: '2rem', fontWeight: 'bold', marginBottom: '10px' }}>NETFLIX</div>

            <div style={{ background: '#1a1a1a', borderRadius: '12px', padding: '36px', width: '100%', maxWidth: '480px', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
                {/* Plan Summary */}
                <div style={{ background: '#111', borderRadius: '8px', padding: '16px', marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <div style={{ fontSize: '13px', color: '#aaa' }}>Selected Plan</div>
                        <div style={{ fontWeight: 'bold', fontSize: '20px', marginTop: '4px' }}>{plan.name}</div>
                    </div>
                    <div style={{ fontSize: '22px', fontWeight: 'bold', color: '#E50914' }}>{plan.price}<span style={{ fontSize: '13px', color: '#aaa' }}>/mo</span></div>
                </div>

                {/* Payment Method Tabs */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                    {['card', 'upi', 'netbanking'].map(m => (
                        <button key={m} onClick={() => setMethod(m)} style={{
                            flex: 1, padding: '10px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px',
                            backgroundColor: method === m ? '#E50914' : '#333',
                            color: 'white', textTransform: 'capitalize'
                        }}>
                            {m === 'netbanking' ? 'Net Banking' : m === 'card' ? '💳 Card' : '📱 UPI'}
                        </button>
                    ))}
                </div>

                <form onSubmit={handlePay} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {method === 'card' && <>
                        <div>
                            <label style={{ fontSize: '13px', color: '#aaa', marginBottom: '6px', display: 'block' }}>Cardholder Name</label>
                            <input name="name" placeholder="As on card" value={form.name} onChange={handleChange} {...inp()} />
                            {errors.name && <span style={{ color: '#E50914', fontSize: '12px' }}>{errors.name}</span>}
                        </div>
                        <div>
                            <label style={{ fontSize: '13px', color: '#aaa', marginBottom: '6px', display: 'block' }}>Card Number</label>
                            <input name="card" placeholder="1234 5678 9012 3456" value={form.card} onChange={handleChange} {...inp()} />
                            {errors.card && <span style={{ color: '#E50914', fontSize: '12px' }}>{errors.card}</span>}
                        </div>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <div style={{ flex: 1 }}>
                                <label style={{ fontSize: '13px', color: '#aaa', marginBottom: '6px', display: 'block' }}>Expiry</label>
                                <input name="expiry" placeholder="MM/YY" value={form.expiry} onChange={handleChange} {...inp()} />
                                {errors.expiry && <span style={{ color: '#E50914', fontSize: '12px' }}>{errors.expiry}</span>}
                            </div>
                            <div style={{ flex: 1 }}>
                                <label style={{ fontSize: '13px', color: '#aaa', marginBottom: '6px', display: 'block' }}>CVV</label>
                                <input name="cvv" placeholder="•••" value={form.cvv} onChange={handleChange} type="password" {...inp()} />
                                {errors.cvv && <span style={{ color: '#E50914', fontSize: '12px' }}>{errors.cvv}</span>}
                            </div>
                        </div>
                    </>}

                    {method === 'upi' && (
                        <div>
                            <label style={{ fontSize: '13px', color: '#aaa', marginBottom: '6px', display: 'block' }}>UPI ID</label>
                            <input name="upi" placeholder="yourname@upi" value={form.upi} onChange={handleChange} {...inp()} />
                            {errors.upi && <span style={{ color: '#E50914', fontSize: '12px' }}>{errors.upi}</span>}
                            <p style={{ color: '#aaa', fontSize: '12px', marginTop: '8px' }}>Works with GPay, PhonePe, Paytm, BHIM</p>
                        </div>
                    )}

                    {method === 'netbanking' && (
                        <div>
                            <label style={{ fontSize: '13px', color: '#aaa', marginBottom: '8px', display: 'block' }}>Select Bank</label>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                {['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'PNB'].map(bank => (
                                    <button key={bank} type="button" style={{
                                        padding: '12px', borderRadius: '6px', border: '1px solid #444',
                                        backgroundColor: '#222', color: 'white', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
                                    }}
                                        onClick={handlePay}>
                                        {bank}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {method !== 'netbanking' && (
                        <button type="submit" disabled={processing} style={{
                            backgroundColor: processing ? '#888' : '#E50914', color: 'white',
                            border: 'none', borderRadius: '6px', padding: '16px', fontSize: '17px',
                            fontWeight: 'bold', cursor: processing ? 'not-allowed' : 'pointer',
                            marginTop: '8px', transition: 'background-color 0.2s'
                        }}>
                            {processing ? 'Processing...' : `Pay ${plan.price}`}
                        </button>
                    )}

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: '#666', fontSize: '12px', marginTop: '4px' }}>
                        <span>🔒</span> 256-bit SSL Encrypted | Secure Payment
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Payment;
