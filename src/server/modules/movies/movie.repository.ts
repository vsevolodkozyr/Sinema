import "server-only";
import { db, TABLES } from "../../db/db";
import { RowDataPacket } from "mysql2";
import { IMovieCardRaw, MovieParamsRaw } from "./movie.types";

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
};
