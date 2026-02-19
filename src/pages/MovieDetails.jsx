import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getMovieDetails, searchMovies } from '../services/api';

const MovieCard = ({ movie }) => (
    <Link to={`/movie/${movie.imdbID}`} style={{ textDecoration: 'none', color: 'white', flex: '0 0 auto' }}>
        <div
            style={{ transition: 'transform 0.2s', cursor: 'pointer' }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.07)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1.0)'}
        >
            <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150x225?text=No+Poster'}
                alt={movie.Title}
                style={{ width: '150px', height: '225px', objectFit: 'cover', borderRadius: '6px', display: 'block' }}
            />
            <p style={{ marginTop: '6px', fontSize: '0.8rem', fontWeight: '600', width: '150px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{movie.Title}</p>
            <p style={{ color: '#aaa', fontSize: '0.72rem' }}>{movie.Year}</p>
        </div>
    </Link>
);

const RecommendationRow = ({ title, query }) => {
    const { id } = useParams();
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        searchMovies(query).then(data => {
            if (data) setMovies(data.filter(m => m.imdbID !== id).slice(0, 10));
        });
    }, [query, id]);

    if (!movies.length) return null;

    return (
        <div style={{ marginBottom: '36px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '12px', color: '#eee' }}>{title}</h3>
            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '12px', scrollbarWidth: 'none' }}>
                {movies.map(m => <MovieCard key={m.imdbID} movie={m} />)}
            </div>
        </div>
    );
};

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
        getMovieDetails(id).then(data => setMovie(data));
    }, [id]);

    if (!movie) return (
        <div style={{ color: 'white', textAlign: 'center', marginTop: '100px', backgroundColor: '#141414', minHeight: '100vh' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>⏳</div>
            Loading...
        </div>
    );

    // Derive genre-based recommendation queries
    const genres = movie.Genre ? movie.Genre.split(',').map(g => g.trim()) : [];
    const primaryGenre = genres[0] || 'Action';
    const actorQuery = movie.Actors ? movie.Actors.split(',')[0].trim() : '';

    return (
        <div style={{ backgroundColor: '#141414', minHeight: '100vh', color: 'white' }}>
            {/* Backdrop */}
            <div style={{
                position: 'relative',
                background: `linear-gradient(to bottom, rgba(20,20,20,0.3) 0%, rgba(20,20,20,1) 100%), url(${movie.Poster !== 'N/A' ? movie.Poster : ''}) center/cover no-repeat`,
                minHeight: '360px',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '0 4% 30px'
            }}>
                {/* Navbar */}
                <nav style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '18px 4%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.3)' }}>
                    <Link to="/dashboard" style={{ color: '#E50914', fontSize: '1.8rem', fontWeight: 'bold', textDecoration: 'none' }}>NETFLIX</Link>
                    <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none', background: 'rgba(0,0,0,0.4)', padding: '8px 16px', borderRadius: '4px', fontSize: '14px' }}>← Dashboard</Link>
                </nav>
            </div>

            {/* Main Content */}
            <div style={{ display: 'flex', flexDirection: 'row', padding: '0 4% 40px', gap: '40px', flexWrap: 'wrap', marginTop: '-80px', position: 'relative', zIndex: 2 }}>
                {/* Poster */}
                <div style={{ flex: '0 0 260px' }}>
                    <img
                        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/260x390?text=No+Poster'}
                        alt={movie.Title}
                        style={{ width: '100%', borderRadius: '10px', boxShadow: '0 8px 30px rgba(0,0,0,0.7)' }}
                    />
                </div>

                {/* Details */}
                <div style={{ flex: '1', minWidth: '280px' }}>
                    <h1 style={{ fontSize: '2.6rem', margin: '0 0 8px 0', lineHeight: 1.1 }}>{movie.Title}</h1>
                    <div style={{ color: '#aaa', marginBottom: '14px', display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '14px' }}>
                        <span style={{ color: '#46d369', fontWeight: 'bold', fontSize: '16px' }}>⭐ {movie.imdbRating}</span>
                        <span>{movie.Year}</span>
                        <span>{movie.Rated}</span>
                        <span>{movie.Runtime}</span>
                        <span>{movie.Language}</span>
                    </div>

                    <div style={{ marginBottom: '18px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {genres.map(g => (
                            <span key={g} style={{ border: '1px solid #555', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', color: '#ddd' }}>{g}</span>
                        ))}
                    </div>

                    <p style={{ fontSize: '1rem', lineHeight: '1.7', marginBottom: '24px', color: '#ccc', maxWidth: '700px' }}>
                        {movie.Plot}
                    </p>

                    <div style={{ marginBottom: '24px', fontSize: '14px', color: '#bbb', lineHeight: 2 }}>
                        <p><strong style={{ color: 'white' }}>Director:</strong> {movie.Director}</p>
                        <p><strong style={{ color: 'white' }}>Cast:</strong> {movie.Actors}</p>
                        <p><strong style={{ color: 'white' }}>Country:</strong> {movie.Country}</p>
                        <p><strong style={{ color: 'white' }}>Awards:</strong> {movie.Awards}</p>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <button
                            className="netflix-btn"
                            style={{ padding: '14px 36px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}
                            onClick={() => navigate('/subscription')}
                        >
                            ▶ Watch Now
                        </button>
                        <button
                            style={{ padding: '14px 28px', fontSize: '1rem', backgroundColor: 'rgba(109,109,110,0.7)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                            onClick={() => navigate('/subscription')}
                        >
                            ⭐ Subscribe to Watch
                        </button>
                    </div>
                    <p style={{ marginTop: '10px', color: '#666', fontSize: '12px' }}>A subscription plan is required to watch this title.</p>
                </div>
            </div>

            {/* Recommendations */}
            <div style={{ padding: '30px 4% 60px' }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 'bold', marginBottom: '28px', borderLeft: '4px solid #E50914', paddingLeft: '14px' }}>
                    You May Also Like
                </h2>
                <RecommendationRow title={`More ${primaryGenre} Titles`} query={primaryGenre} />
                {actorQuery && <RecommendationRow title={`More from ${actorQuery}`} query={actorQuery} />}
                {genres[1] && <RecommendationRow title={`${genres[1]} Picks`} query={genres[1]} />}
            </div>
        </div>
    );
};

export default MovieDetails;
