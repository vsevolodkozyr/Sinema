export interface IMovie {
  movie_id: number;
  title: string;
  description: string;
  duration_minutes: string;
  release_date: Date;
  age_rating_id: number;
  poster_url: string;
  trailer_url: string;
}

export interface IAgeRating {
  age_rating_id: number;
  age_rating: string;
}

export interface IGenre {
  genre_id: number;
  name: string;
}

export interface IMovieCountry extends Pick<IMovie, "movie_id"> {
  country_code: string;
}

export interface IMovieGenre
  extends Pick<IMovie, "movie_id">, Pick<IGenre, "genre_id"> {}

export interface IMovieLanguage extends Pick<IMovie, "movie_id"> {
  movie_language_id: string;
  language_code: string;
  is_active: boolean;
}

export interface IMovieCardRaw {
  movie_id: number;
  title: string;
  duration_minutes: number;
  release_date: Date;
  age_rating: string;
  poster_url: string;
  trailer_url: string;
  genres: string[];
}

export interface IMovieCard {
  id: number;
  posterUrl: string;
  trailerUrl: string;
  title: string;
  duration: number;
  ageRating: string;
  releaseDate: Date;
  genres: string[];
}
