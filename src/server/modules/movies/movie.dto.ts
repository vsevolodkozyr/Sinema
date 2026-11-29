import { IMovieCard, IMovieCardRaw } from "./movie.types";

export const movieCardDTO = (data: IMovieCardRaw[]) => {
  const dto = data.map((item) => {
    const dtoItem: IMovieCard = {
      id: item.movie_id,
      ageRating: item.age_rating,
      duration: item.duration_minutes,
      genres: item.genres,
      posterUrl: item.poster_url,
      releaseDate: item.release_date,
      title: item.title,
      trailerUrl: item.trailer_url,
    };
    return dtoItem;
  });
  return dto;
};
