# CineScope — Movie Discovery App

CineScope is a responsive movie discovery web application built with React and Tailwind CSS. It allows users to explore popular movies, search for titles, view movie details, and maintain a personal watchlist.

## Features

- Browse popular movies.
- Search for movies by title.
- View movie details, ratings, genres, release dates, and overviews.
- Add movies to and remove movies from a personal watchlist.
- Persist watchlist data using browser LocalStorage.
- Responsive movie grid and interactive UI.
- Fetch movie data from The Movie Database (TMDB) API.

## Tech Stack

- React
- JavaScript
- Vite
- Tailwind CSS
- Axios
- React Router
- TMDB API
- Browser LocalStorage

## Getting Started

### Prerequisites

- Node.js and npm installed.
- A TMDB API key.

### Installation

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder:

   ```bash
   cd cinescope
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and add your TMDB API key:

   ```env
   VITE_TMDB_API_KEY=your_tmdb_api_key
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL displayed in your terminal.

## Environment Variables

The application uses the following environment variable:

- `VITE_TMDB_API_KEY` — TMDB API key used for movie data requests.

Never commit your `.env` file or publish your API key in the README.

## Future Improvements

- Add pagination or infinite scrolling.
- Add movie genre filters.
- Improve error handling and loading states.
- Deploy the application online.

## Author

Nikhil Chavhan

Built as a portfolio project to practise React, API integration, routing, state management, and responsive UI development.
