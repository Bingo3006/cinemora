🎬 Cinemora 

Find something worth watching.

Cinemora is a modern, cinematic movie discovery web app built with React
and the OMDb API. It lets users search for movies, explore detailed
information, and build a personal favorites collection through a smooth,
immersive interface.

✨ Features 

🔎 Search movies by title
🎬 Cinematic movie cards and discovery UI
📖 Detailed movie information
❤️ Add and remove favorites
🚫 Prevent duplicate favorites
💾 Persist favorites locally
🧭 React Router navigation
⚡ Fast Vite development setup
📱 Responsive, modern interface
🌈 Dynamic visual styling and cinematic mood
🛡️ Environment-based API key configuration

🛠️ Tech Stack 

Technology      Purpose

React           Frontend UI
Vite            Development and build tooling
JavaScript      Application logic
React Router    Client-side routing
CSS             Styling and animations
OMDb API        Movie data
Context API     Favorites state management
Local Storage   Favorites persistence

🗂️ Project Structure {#card_index_dividers-project-structure}

cinemora/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ErrorMessage.jsx
│   │   ├── Loader.jsx
│   │   ├── MovieCard.jsx
│   │   ├── MovieList.jsx
│   │   ├── Navbar.jsx
│   │   └── SearchBar.jsx
│   ├── context/
│   │   └── MovieContext.jsx
│   ├── pages/
│   │   ├── Favourites.jsx
│   │   ├── Home.jsx
│   │   └── MovieDetails.jsx
│   ├── services/
│   │   └── movieApi.js
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── package.json
└── vite.config.js

🚀 Getting Started {#rocket-getting-started}

1. Clone the repository 

git clone https://github.com/Bingo3006/cinemora.git
cd cinemora

2. Install dependencies }

npm install

3. Configure the OMDb API 

Create a .env file in the project root:

VITE_OMDB_API_KEY=your_api_key_here

Get an API key from the OMDb API website.

Important: Never commit your real .env file. It is excluded
through .gitignore.

4. Start the development server 

npm run dev

Open the local URL shown by Vite in your browser.

🔐 Environment Variables 

Cinemora expects:

VITE_OMDB_API_KEY=your_api_key_here

A safe .env.example file is included so the required variable is clear
without exposing a real API key.

🧠 What I Learned 
This project was built to practice and demonstrate:

* React component architecture

* React Hooks

* Context API and shared state

* API integration with Axios

* Asynchronous data fetching

* Dynamic routing

* Conditional rendering

* Local storage

* Responsive CSS

* Git and GitHub workflow

* Building a polished frontend from scratch

🔮 Future Improvements 

Cinemora is actively evolving. Planned improvements include:

🎯 Personalized movie recommendations
🎭 Genre and mood-based discovery
⭐ Advanced filtering and sorting
🎞️ Movie trailers
👤 User accounts
☁️ Cloud-synced favorites
🌐 Production deployment
📊 Personalized watch history
🤖 AI-powered recommendations

👨‍💻 Author 
Ankur Bhattacharya
Built with React, curiosity, and a love for good movies. 🍿
