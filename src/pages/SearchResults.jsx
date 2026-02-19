import { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { searchMovies } from '../services/api';

const TRENDING_CATEGORIES = [
    { label: '🔥 Trending', query: 'Avengers' },
    { label: '🎭 Drama', query: 'Drama' },
    { label: '😂 Comedy', query: 'Comedy' },
    { label: '💥 Action', query: 'Action' },
    { label: '🇰🇷 K-Dramas', query: 'Korean' },
    { label: '🎬 Sci-Fi', query: 'Sci-Fi' },
    { label: '🇮🇳 Bollywood', query: 'Hindi' },
    { label: '💀 Horror', query: 'Horror' },
    { label: '🎵 Musical', query: 'Musical' },
    { label: '🕵️ Thriller', query: 'Thriller' },
];

const MovieCard = ({ movie }) => (
    <Link to={`/movie/${movie.imdbID}`} style={{ textDecoration: 'none', color: 'white' }}>
        <div
            style={{ transition: 'transform 0.2s', cursor: 'pointer' }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1.0)'}
        >
            <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/160x240?text=No+Poster'}
                alt={movie.Title}
                style={{ width: '100%', borderRadius: '6px', aspectRatio: '2/3', objectFit: 'cover', display: 'block' }}
            />
            <p style={{ marginTop: '8px', fontSize: '0.85rem', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{movie.Title}</p>
            <p style={{ color: '#aaa', fontSize: '0.75rem' }}>{movie.Year}</p>
        </div>
    </Link>
);

const SearchResults = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const query = searchParams.get('q') || '';
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [localQuery, setLocalQuery] = useState(query);
    const [recommendations, setRecommendations] = useState([]);
    const [activeChip, setActiveChip] = useState('');

    // Fetch search results
    useEffect(() => {
        if (!query) return;
        setLocalQuery(query);
        setLoading(true);
        searchMovies(query).then(data => {
            setMovies(data || []);
            setLoading(false);
        });
    }, [query]);

    // Fetch recommendations when no query or load trending as fallback
    useEffect(() => {
        searchMovies('2024').then(data => setRecommendations(data || []));
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (localQuery.trim()) navigate(`/search?q=${encodeURIComponent(localQuery.trim())}`);
    };

    const handleChip = (chip) => {
        setActiveChip(chip.query);
        navigate(`/search?q=${encodeURIComponent(chip.query)}`);
    };

    return (
        <div style={{ backgroundColor: '#141414', minHeight: '100vh', color: 'white', paddingBottom: '60px' }}>
            {/* Navbar */}
            <nav style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '14px 4%', backgroundColor: 'rgba(20,20,20,0.97)',
                position: 'sticky', top: 0, zIndex: 100, gap: '16px', flexWrap: 'wrap'
            }}>
                <Link to="/dashboard" style={{ color: '#E50914', fontSize: '1.8rem', fontWeight: 'bold', textDecoration: 'none' }}>NETFLIX</Link>

                {/* Inline Search */}
                <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', flex: 1, maxWidth: '520px' }}>
                    <input
                        type="text"
                        value={localQuery}
                        onChange={e => setLocalQuery(e.target.value)}
                        placeholder="Search movies, series, K-dramas..."
                        style={{
                            flex: 1, padding: '10px 16px', borderRadius: '6px',
                            border: '1px solid #555', backgroundColor: '#222',
                            color: 'white', fontSize: '15px', outline: 'none'
                        }}
                    />
                    <button type="submit" className="netflix-btn" style={{ padding: '10px 20px', whiteSpace: 'nowrap' }}>Search</button>
                </form>

                <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none', fontSize: '14px' }}>← Back</Link>
            </nav>

            <div style={{ padding: '28px 4%' }}>
                {/* Category Chips */}
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '30px' }}>
                    {TRENDING_CATEGORIES.map(chip => (
                        <button
                            key={chip.query}
                            onClick={() => handleChip(chip)}
                            style={{
                                padding: '7px 16px', borderRadius: '20px', border: 'none', cursor: 'pointer',
                                fontWeight: '600', fontSize: '13px', transition: 'all 0.2s',
                                backgroundColor: activeChip === chip.query ? '#E50914' : '#2a2a2a',
                                color: 'white'
                            }}
                        >{chip.label}</button>
                    ))}
                </div>

                {/* Search Results */}
                {query && (
                    <>
                        <h2 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>
                            {loading ? '🔍 Searching...' : `Results for "${query}" — ${movies.length} found`}
                        </h2>

                        {!loading && movies.length === 0 && (
                            <div style={{ color: '#aaa', fontSize: '1.1rem', marginBottom: '40px' }}>
                                <p>😕 No results found for "<strong style={{ color: 'white' }}>{query}</strong>".</p>
                                <p style={{ fontSize: '14px', marginTop: '8px' }}>Try one of the categories above!</p>
                            </div>
                        )}

                        {!loading && movies.length > 0 && (
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(155px, 1fr))',
                                gap: '20px',
                                marginBottom: '50px'
                            }}>
                                {movies.map(movie => <MovieCard key={movie.imdbID} movie={movie} />)}
                            </div>
                        )}
                    </>
                )}

                {/* Recommendations Section */}
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '20px', borderLeft: '4px solid #E50914', paddingLeft: '14px' }}>
                        🎯 Recommended For You
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(155px, 1fr))',
                        gap: '20px'
                    }}>
                        {recommendations.map(movie => <MovieCard key={movie.imdbID} movie={movie} />)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchResults;
