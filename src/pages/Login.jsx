import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [isSignIn, setIsSignIn] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock authentication
        if (email && password) {
            if (!isSignIn) {
                navigate('/subscription');
            } else {
                navigate('/dashboard');
            }
        }
    };

    return (
        <div className="login-page" style={{
            backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg")',
            backgroundSize: 'cover',
            width: '100vw',
            height: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <div className="login-card" style={{
                backgroundColor: 'rgba(0, 0, 0, 0.75)',
                padding: '60px 68px 40px',
                borderRadius: '4px',
                width: '100%',
                maxWidth: '450px',
                minHeight: '660px'
            }}>
                <h1 style={{ marginBottom: '28px', fontSize: '32px', fontWeight: 'bold' }}>
                    {isSignIn ? 'Sign In' : 'Sign Up'}
                </h1>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <input
                        type="email"
                        placeholder="Email or phone number"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                            padding: '16px 20px',
                            borderRadius: '4px',
                            border: 'none',
                            backgroundColor: '#333',
                            color: 'white',
                            fontSize: '16px'
                        }}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{
                            padding: '16px 20px',
                            borderRadius: '4px',
                            border: 'none',
                            backgroundColor: '#333',
                            color: 'white',
                            fontSize: '16px'
                        }}
                        required
                    />
                    <button type="submit" className="netflix-btn" style={{
                        padding: '16px',
                        fontSize: '16px',
                        marginTop: '24px'
                    }}>
                        {isSignIn ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>

                <div style={{ marginTop: '16px', color: '#737373', fontSize: '16px' }}>
                    {isSignIn ? (
                        <p>New to Netflix? <span
                            onClick={() => setIsSignIn(false)}
                            style={{ color: 'white', cursor: 'pointer', marginLeft: '4px' }}
                        >Sign up now.</span></p>
                    ) : (
                        <p>Already have an account? <span
                            onClick={() => setIsSignIn(true)}
                            style={{ color: 'white', cursor: 'pointer', marginLeft: '4px' }}
                        >Sign in.</span></p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Login;
