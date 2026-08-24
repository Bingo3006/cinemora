import axios from "axios";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
console.log("API KEY: ", API_KEY);
const BASE_URL = "https://www.omdbapi.com/";
export const searchMovies = async (movieName) => {
    try {
    const response = await axios.get(BASE_URL, {
        params: {
            apikey: API_KEY,
            s: movieName,
        },
    });
    return response.data;
}  catch (error) {
console.error(error);
throw error;

   }
 };
 export const getMovieDetails = async (id) => {
    try {
        const response = await axios.get(BASE_URL, {
            params: {
              apikey: API_KEY,
              i : id,
              plot: "full",  
            },
        });
        return response.data;
    } catch(error){
        console.error(error);
        throw error;
    }
    };