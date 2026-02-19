import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { searchMovies } from '../services/api';
import DigitalClock from '../components/DigitalClock';

const ROW_CATEGORIES = [
    { title: 'Trending Now', query: 'Avengers' },
    { title: 'K-Dramas & Korean Hits', query: 'Korean' },
    { title: 'Popular Web Series', query: 'Series' },
    { title: 'Bollywood Blockbusters', query: 'Hindi' },
    { title: 'Tollywood Hits (Telugu)', query: 'Telugu' },
    { title: 'Kollywood Classics (Tamil)', query: 'Tamil' },
    { title: 'Action Movies', query: 'Action' },
    { title: 'New Releases', query: '2024' },
    { title: 'Comedy Hits', query: 'Comedy' }
];

const MovieRow = ({ title, query }) => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        searchMovies(query).then(data => {
            if (data) setMovies(data);
        });
    }, [query]);

    return (
        <div className="movie-row" style={{ marginBottom: '40px', paddingLeft: '4%' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '12px' }}>{title}</h2>
            <div style={{
                display: 'flex',
                gap: '10px',
                overflowX: 'auto',
                paddingBottom: '20px',
                scrollbarWidth: 'none'
            }}>
                {movies.length === 0 && [1, 2, 3, 4, 5].map(n => (
                    <div key={n} style={{ width: '180px', height: '270px', borderRadius: '6px', backgroundColor: '#2a2a2a', flexShrink: 0, animation: 'pulse 1.5s infinite' }} />
                ))}
                {movies.map(movie => (
                    <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID} style={{ flex: '0 0 auto' }}>
                        <div style={{ transition: 'transform 0.2s' }}
                            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.07)'}
                            onMouseOut={e => e.currentTarget.style.transform = 'scale(1.0)'}
                        >
                            <img
                                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/180x270?text=No+Poster'}
                                alt={movie.Title}
                                style={{ width: '180px', height: '270px', objectFit: 'cover', borderRadius: '6px', cursor: 'pointer', display: 'block' }}
                            />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

const Dashboard = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchFocused, setSearchFocused] = useState(false);
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    return (
        <div style={{ backgroundColor: '#141414', minHeight: '100vh', paddingBottom: '40px' }}>
            {/* Navbar */}
            <nav style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '0 4%', position: 'sticky', top: 0,
                backgroundColor: 'rgba(20, 20, 20, 0.97)', zIndex: 100, height: '68px'
            }}>
                <div style={{ color: '#E50914', fontSize: '2rem', fontWeight: 'bold', letterSpacing: '2px' }}>NETFLIX</div>

                {/* Search Bar */}
                <form onSubmit={handleSearch} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        backgroundColor: searchFocused ? '#1a1a1a' : 'transparent',
                        border: searchFocused ? '1px solid #aaa' : '1px solid transparent',
                        borderRadius: '4px', padding: '6px 12px',
                        transition: 'all 0.3s'
                    }}>
                        <span style={{ color: '#aaa', fontSize: '18px' }}>🔍</span>
                        <input
                            type="text"
                            placeholder="Search movies, series, K-dramas..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            onFocus={() => setSearchFocused(true)}
                            onBlur={() => setSearchFocused(false)}
                            style={{
                                background: 'none', border: 'none', color: 'white',
                                fontSize: '15px', outline: 'none', width: searchFocused ? '280px' : '180px',
                                transition: 'width 0.3s'
                            }}
                        />
                    </div>
                    {searchQuery.trim() && (
                        <button type="submit" className="netflix-btn" style={{ padding: '7px 16px', fontSize: '14px', whiteSpace: 'nowrap' }}>Search</button>
                    )}
                </form>

                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <DigitalClock />
                    <Link to="/subscription" style={{ color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '600' }}>⭐ Upgrade</Link>
                    <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '14px' }}>Sign Out</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <header style={{
                height: '70vh',
                backgroundImage: 'linear-gradient(to right, rgba(20,20,20,0.9) 40%, rgba(20,20,20,0)), linear-gradient(rgba(20,20,20,0), rgba(20,20,20,1) 100%), url("https://image.tmdb.org/t/p/original/8Y43POKjjKDGI9EHOE092B1FghC.jpg")',
                backgroundSize: 'cover', backgroundPosition: 'center top',
                display: 'flex', alignItems: 'center', paddingLeft: '4%', marginBottom: '30px'
            }}>
                <div style={{ maxWidth: '600px' }}>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '16px', lineHeight: 1.1 }}>Unlimited Entertainment</h1>
                    <p style={{ fontSize: '1.2rem', marginBottom: '28px', color: '#ddd', lineHeight: 1.5 }}>
                        Watch Indian, Korean, Hollywood movies & web series anytime, anywhere.
                    </p>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <Link to="/subscription">
                            <button className="netflix-btn" style={{ padding: '12px 28px', fontSize: '1.1rem' }}>▶ Start Watching</button>
                        </Link>
                        <button style={{
                            padding: '12px 28px', fontSize: '1.1rem',
                            backgroundColor: 'rgba(109,109,110,0.7)', color: 'white',
                            border: 'none', borderRadius: '4px', cursor: 'pointer'
                        }}>ℹ More Info</button>
                    </div>
                </div>
            </header>

            {/* Movie Rows */}
            {ROW_CATEGORIES.map((cat, index) => (
                <MovieRow key={index} title={cat.title} query={cat.query} />
            ))}
        </div>
    );
};

export default Dashboard;
