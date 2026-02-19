const API_KEY = '9abd440e';
const BASE_URL = 'http://www.omdbapi.com/';

export const searchMovies = async (query) => {
    try {
        const response = await fetch(`${BASE_URL}?s=${query}&apikey=${API_KEY}`);
        const data = await response.json();

        // If exact match fails, try a fallback for better UX
        if (!data.Search && query.includes('Korean')) {
            const fallback = await fetch(`${BASE_URL}?s=Love&apikey=${API_KEY}`);
            const fallbackData = await fallback.json();
            return fallbackData.Search || [];
        }

        return data.Search || [];
    } catch (error) {
        console.error("Error fetching movies:", error);
        return [];
    }
};

export const getMovieDetails = async (id) => {
    try {
        const response = await fetch(`${BASE_URL}?i=${id}&apikey=${API_KEY}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching movie details:", error);
        return null;
    }
};
