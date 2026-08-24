import { useState } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import { searchMovies } from "../services/movieApi";
import MovieList from "../components/MovieList";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeMood, setActiveMood] = useState(null);

  const moods = [
    {
      id: "dreamy",
      icon: "☾",
      name: "Dreamy",
      description: "Slow & atmospheric",
      search: "Drama",
    },
    {
      id: "mind",
      icon: "◈",
      name: "Mind-bending",
      description: "Make me question reality",
      search: "Inception",
    },
    {
      id: "intense",
      icon: "ϟ",
      name: "Intense",
      description: "No time to breathe",
      search: "Action",
    },
    {
      id: "emotional",
      icon: "♡",
      name: "Emotional",
      description: "Something that stays",
      search: "Romance",
    },
    {
      id: "strange",
      icon: "◎",
      name: "Strange",
      description: "Take me somewhere weird",
      search: "Mystery",
    },
    {
      id: "fun",
      icon: "✦",
      name: "Fun",
      description: "Forget everything",
      search: "Comedy",
    },
  ];

  const handleSearch = async (movieName) => {
    if (!movieName.trim()) return;

    try {
      setLoading(true);
      setError("");

      const data = await searchMovies(movieName);

      if (data.Search) {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError("Nothing found in this universe.");
      }
    } catch (error) {
      console.error(error);
      setError("The connection got lost. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const selectMood = (mood) => {
    setActiveMood(mood.id);
    handleSearch(mood.search);
  };

  const surpriseMe = () => {
    const randomMood =
      moods[Math.floor(Math.random() * moods.length)];

    selectMood(randomMood);
  };

  return (
    <>
      <Navbar />

      <main className={`cinema-home ${activeMood ? `mood-${activeMood}` : ""}`}>

        {/* ================= HERO ================= */}

        <section className="cinema-hero">

          <div className="hero-noise"></div>

          <div className="hero-glow glow-one"></div>
          <div className="hero-glow glow-two"></div>

          {/* Floating cinematic objects */}

          <div className="floating-frame frame-one">
            <span>🎞</span>
          </div>

          <div className="floating-frame frame-two">
            <span>✦</span>
          </div>

          <div className="floating-frame frame-three">
            <span>◉</span>
          </div>

          <div className="hero-main">

            <div className="hero-kicker">
              <span className="pulse-dot"></span>
              CINEMA, BUT PERSONAL
            </div>

            <h1 className="cinema-title">
              What kind of
              <br />
              <span>story</span> do you want?
            </h1>

            <p className="cinema-subtitle">
              Don't search for a movie.
              <br />
              Tell us how you want to feel.
            </p>

            {/* SEARCH */}

            <div className="cinema-search">
              <SearchBar onSearch={handleSearch} />
            </div>

            {/* SURPRISE */}

            <button
              className="surprise-button"
              onClick={surpriseMe}
            >
              <span>✦</span>
              Surprise me
              <small>I'm feeling lucky</small>
            </button>

          </div>


          {/* ================= MOOD ORBIT ================= */}

          <div className="mood-orbit">

            <div className="orbit-ring ring-large"></div>
            <div className="orbit-ring ring-medium"></div>
            <div className="orbit-ring ring-small"></div>

            <div className="orbit-center">
              <span>🎬</span>
              <small>YOUR<br />MOOD</small>
            </div>

            {moods.map((mood, index) => (
              <button
                key={mood.id}
                className={`orbit-mood mood-${index} ${
                  activeMood === mood.id ? "active" : ""
                }`}
                onClick={() => selectMood(mood)}
              >
                <span>{mood.icon}</span>
                <strong>{mood.name}</strong>
              </button>
            ))}

          </div>

        </section>


        {/* ================= MOOD SECTION ================= */}

        <section className="vibe-section">

          <div className="vibe-header">

            <div>
              <span className="tiny-label">
                CHOOSE YOUR ATMOSPHERE
              </span>

              <h2>
                Follow the feeling.
              </h2>
            </div>

            <p>
              Every mood leads somewhere different.
            </p>

          </div>


          <div className="vibe-grid">

            {moods.map((mood) => (
              <button
                key={mood.id}
                className={`vibe-card ${
                  activeMood === mood.id ? "selected" : ""
                }`}
                onClick={() => selectMood(mood)}
              >

                <span className="vibe-number">
                  0{moods.indexOf(mood) + 1}
                </span>

                <span className="vibe-icon">
                  {mood.icon}
                </span>

                <div>
                  <h3>{mood.name}</h3>
                  <p>{mood.description}</p>
                </div>

                <span className="vibe-arrow">
                  →
                </span>

              </button>
            ))}

          </div>

        </section>


        {/* ================= RESULTS ================= */}

        <section className="cinema-results">

          {loading && (
            <div className="cinema-loading">

              <div className="loading-orbit">
                <span></span>
              </div>

              <h3>
                Searching the cinematic universe...
              </h3>

              <p>
                Finding something you'll remember.
              </p>

            </div>
          )}


          {!loading && error && (
            <div className="cinema-error">

              <span>◌</span>

              <h2>{error}</h2>

              <p>
                Try another title or choose a different mood.
              </p>

            </div>
          )}


          {!loading && !error && movies.length > 0 && (
            <>

              <div className="results-intro">

                <div>
                  <span className="tiny-label">
                    YOUR DISCOVERY
                  </span>

                  <h2>
                    Something caught your attention.
                  </h2>
                </div>

                <span className="movie-count">
                  {movies.length} results
                </span>

              </div>

              <MovieList movies={movies} />

            </>
          )}


          {!loading &&
            !error &&
            movies.length === 0 && (

            <div className="empty-cinema">

              <div className="empty-symbol">
                ✦
              </div>

              <h2>
                The screen is yours.
              </h2>

              <p>
                Search for a movie or choose a feeling
                above to begin your journey.
              </p>

            </div>

          )}

        </section>

      </main>
    </>
  );
}

export default Home;