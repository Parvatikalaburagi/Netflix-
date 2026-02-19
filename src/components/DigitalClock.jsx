import { useState, useEffect } from 'react';

const DigitalClock = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const pad = (n) => String(n).padStart(2, '0');
    const hours = time.getHours();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = pad(hours % 12 || 12);
    const minutes = pad(time.getMinutes());
    const seconds = pad(time.getSeconds());

    const dateStr = time.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            lineHeight: 1.2,
            userSelect: 'none'
        }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: '700', fontVariantNumeric: 'tabular-nums', letterSpacing: '2px', color: 'white' }}>
                    {displayHours}:{minutes}
                </span>
                <span style={{ fontSize: '0.65rem', color: '#E50914', fontWeight: 'bold', marginLeft: '2px' }}>
                    :{seconds}
                </span>
                <span style={{ fontSize: '0.65rem', color: '#aaa', marginLeft: '4px', fontWeight: '600' }}>
                    {ampm}
                </span>
            </div>
            <div style={{ fontSize: '0.65rem', color: '#888', letterSpacing: '0.5px' }}>{dateStr}</div>
        </div>
    );
};

export default DigitalClock;
