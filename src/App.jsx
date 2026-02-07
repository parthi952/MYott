import { useEffect, useState } from 'react'
import { SearchQuery } from './components/Search';
import { Filter } from './components/Filter';

const OMDB_API = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API;




export const App = () => {
 const [search, setSearch] = useState("avenger");
const [errormsg, seterrormsg] = useState("");
const [movies, setMovies] = useState([]);
const [year, setyear] = useState("");

 
  const fetchMovies = async () => {
  try {
    const response = await fetch(
      `${OMDB_API}?s=${search}&y=${year}&type=movie&apikey=${API_KEY}`
    );

    const data = await response.json();
     console.log("response",response);

    if (data.Response === "False") {
      throw new Error(data.Error);
    }

    let result = data.Search

    setMovies(result);
     if (year) {
      result = result.filter(movie => {
        const movieYear = movie.Year.split("–")[0]; // handles ranges
        return movieYear === year;
      });
    }
 setMovies(result);
    seterrormsg("");
  } catch (error) {
    seterrormsg("Failed to fetch movies 😢");
  }
};
useEffect(() => {
  if (search.trim() !== "") {
    fetchMovies();
  }
}, [search, year]);
  

  return (
    <div className='min-h-screen bg-gradient-to-tl from-purple-900 via-violet-900 to-violet-900'>
      <div className='flex flex-col items-center justify-center'>
        <h1 className='mt-5 font-extrabold text-transparent text-8xl bg-clip-text bg-gradient-to-r from-blue-600 to-pink-600'>
          MY OTT
        </h1>

        <h1 className='font-bold text-3xl text-white mt-10'>
          Find <span className='text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 text-5xl'>Movies</span> You'll Enjoy Without The Hassle
        </h1>

        <SearchQuery S1={search} S2={setSearch} />
      </div>

      <section className='px-10 mt-10 text-white'>
        {errormsg && <p className='text-red-700'>{errormsg}</p>}
      <div className='flex justify-between'>
        <h2 className='text-2xl font-bold mb-4'>All Movies</h2>


<div className="flex items-center gap-4 drob">
  <h4 className="text-lg font-semibold text-white">
    Filter :
  </h4>

  <select
    onChange={(e) => setyear(e.target.value)}
    className="
      bg-violet-800
      text-white
      px-4
      py-2
      rounded-lg
      border
      border-violet-600
      focus:outline-none
      focus:ring-2
      focus:ring-pink-500
      hover:bg-violet-700
      transition
      cursor-pointer
    "
  >
    <option value="">Year</option>
    <option value="2000">2000</option>
    <option value="2001">2001</option>
    <option value="2002">2002</option>
    <option value="2003">2003</option>
  </select>
</div>



      </div>
        <div className='grid grid-cols-2 md:grid-cols-6 gap-4 pb-6'>
          {movies.map(movie => (
  <div key={movie.imdbID}>
    <div className=' flex flex-col bg-white/20  h-95 backdrop-blur-lg rounded-xl p-3'>
         <img src={movie.Poster} alt="" className='h-60 object-cover  rounded-xl'/>
         <div className='mt-5 text-left'>
          <p className='text-blue-200 font-black'>{movie.Title}</p>
          <p className='text-small'>{movie.Year}</p>
          </div>  
    </div>
 
  </div>
))}

        </div>
      </section>
    </div>
  );
};
