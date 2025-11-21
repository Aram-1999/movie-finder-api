# Movie Finder API

This is a server that fetches data from the OMDb (Open Movie Database) API and allows users to search for movies by title. Visiting `/api/search?title={title}` returns a list of movies that contain the given title in JSON format. Visiting `/api/movies/{id}` returns detailed information about a specific movie based on its IMDb ID. The project uses Express and Axios.