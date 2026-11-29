import mysql from "mysql2/promise";

const globalForDb = globalThis as unknown as { pool?: mysql.Pool };

export const db =
  globalForDb.pool ??
  mysql.createPool({
    uri: process.env.DATABASE_URL,
    connectionLimit: 5,
    waitForConnections: true,
    ssl:
      process.env.DB_SSL === "true" ? { rejectUnauthorized: true } : undefined,
    timezone: "Z",
  });

if (process.env.NODE_ENV !== "production") globalForDb.pool = db;

// try {
//   const connection = await db.getConnection();
//   console.log("✅ Pool connection successful!");
//   connection.release();
// } catch (error) {
//   console.error("❌ Pool connection failed:", error.message);
// }

export const TABLES = {
  movie: "movie",
  genre: "genre",
  age_rating: "age_rating",
  movie_country: "movie_country",
  movie_genre: "movie_genre",
  movie_language: "movie_language",
};
