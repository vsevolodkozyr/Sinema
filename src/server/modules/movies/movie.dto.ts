import {
  IAgeRating,
  IGenre,
  IMovieCard,
  IMovieCardRaw,
  MovieParamsDto,
  MovieParamsRaw,
} from "./movie.types";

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

export const movieParamsMapping = (data: MovieParamsRaw): MovieParamsDto => {
  const genres: IGenre[] = data.genres.map(({ genre_id, name }) => {
    return {
      id: genre_id,
      name,
    };
  });
  const ageRatings: IAgeRating[] = data.ageRatings.map(
    ({ age_rating_id, code }) => {
      return {
        id: age_rating_id,
        code,
      };
    },
  );

  return { genres, ageRatings };
};
