import "server-only";
import { db, TABLES } from "../../db/db";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import { CreateMovieInput, IMovieCardRaw, MovieParamsRaw } from "./movie.types";

export const movieRepository = {
  async findCards({
    limit,
    offset,
    released = true,
  }: {
    limit: number;
    offset: number;
    released: boolean;
  }) {
    const today = new Date().toISOString().substring(0, 10);
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT m.movie_id,
       m.title,
       m.poster_url,
       m.duration_minutes,
       m.trailer_url,
       m.release_date,
       ar.code AS age_rating,
       COALESCE((
         SELECT JSON_ARRAYAGG(g.name)
           FROM movie_genre as mg
           JOIN genre g ON g.genre_id = mg.genre_id
          WHERE mg.movie_id = m.movie_id
       ), JSON_ARRAY()) AS genres
  FROM movie as m
  LEFT JOIN age_rating as ar ON ar.age_rating_id = m.age_rating_id
  WHERE m.release_date ${released ? "<=" : ">"} '${today}'
 ORDER BY m.movie_id
 LIMIT ? OFFSET ?;`,
      [limit, offset],
    );
    return rows as IMovieCardRaw[];
  },

  async getRelatedParams() {
    const [genres, ageRatings] = await Promise.all([
      await db.query<RowDataPacket[]>(`SELECT * FROM genre;`),
      await db.query<RowDataPacket[]>(`SELECT * FROM age_rating;`),
    ]);
    return { genres: genres[0], ageRatings: ageRatings[0] } as MovieParamsRaw;
  },

  async insertMovie(values: CreateMovieInput) {
    const connection = await db.getConnection();

    try {
      await connection.beginTransaction();

      // Insert movie
      const [result] = await connection.execute<ResultSetHeader>(
        `INSERT INTO movie (
        title,
        description,
        duration_minutes,
        release_date,
        age_rating_id,
        poster_url,
        trailer_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?);`,
        [
          values.title,
          values.description,
          values.durationMinutes,
          values.releaseDate,
          values.ageRatingId,
          values.posterUrl,
          values.trailerUrl,
        ],
      );

      const movieId = result.insertId;

      // Insert genres
      if (values.genreIds.length) {
        await connection.query(
          `INSERT INTO movie_genre (movie_id, genre_id)
         VALUES ?;`,
          [values.genreIds.map((genreId) => [movieId, genreId])],
        );
      }

      // Insert languages
      if (values.languageCodes.length) {
        await connection.query(
          `INSERT INTO movie_language (
          movie_id,
          language_code,
          is_active
        ) VALUES ?;`,
          [
            values.languageCodes.map((languageCode) => [
              movieId,
              languageCode,
              true,
            ]),
          ],
        );
      }

      // Insert countries
      if (values.countryCodes.length) {
        await connection.query(
          `INSERT INTO movie_country (movie_id, country_code)
         VALUES ?;`,
          [values.countryCodes.map((countryCode) => [movieId, countryCode])],
        );
      }

      await connection.commit();

      return movieId;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  },
};
