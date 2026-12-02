INSERT INTO Movie (title, description, duration_minutes, release_date, age_rating_id) VALUES
('How to Train Your Dragon',
 'A young Viking named Hiccup befriends Toothless, a wounded dragon, and challenges his tribe''s age-old war against dragons.',
 98, '2010-03-26', (SELECT age_rating_id FROM Age_rating WHERE code = 'PG')),

('Spider-Man: Brand New Day',
 'Peter Parker, forgotten by the world, lives alone as a full-time Spider-Man until mounting pressure triggers a dangerous physical change and a powerful new enemy emerges.',
 150, '2026-07-31', (SELECT age_rating_id FROM Age_rating WHERE code = 'PG-13')),

('The Amazing Spider-Man',
 'Peter Parker uncovers the secrets of his parents'' past while becoming Spider-Man and facing the Lizard, a monster created by Dr. Curt Connors.',
 136, '2012-07-03', (SELECT age_rating_id FROM Age_rating WHERE code = 'PG-13')),

('Dune: Part Two',
 'Paul Atreides joins the Fremen and Chani to take revenge on those who destroyed his family, while facing a choice between love and the fate of the universe.',
 166, '2024-03-01', (SELECT age_rating_id FROM Age_rating WHERE code = 'PG-13')),

('The Hobbit: An Unexpected Journey',
 'Hobbit Bilbo Baggins joins Gandalf and thirteen dwarves on a quest to reclaim the Lonely Mountain from the dragon Smaug.',
 169, '2012-12-14', (SELECT age_rating_id FROM Age_rating WHERE code = 'PG-13')),

('Shutter Island',
 'In 1954, U.S. Marshal Teddy Daniels investigates the disappearance of a patient from a hospital for the criminally insane on a remote island.',
 138, '2010-02-19', (SELECT age_rating_id FROM Age_rating WHERE code = 'R'));


INSERT INTO Movie_genre (movie_id, genre_id)
SELECT m.movie_id, g.genre_id
FROM (
  SELECT 'How to Train Your Dragon' AS title, 'Animation' AS genre UNION ALL
  SELECT 'How to Train Your Dragon', 'Adventure' UNION ALL
  SELECT 'How to Train Your Dragon', 'Family' UNION ALL
  SELECT 'How to Train Your Dragon', 'Fantasy' UNION ALL
  SELECT 'Spider-Man: Brand New Day', 'Action' UNION ALL
  SELECT 'Spider-Man: Brand New Day', 'Adventure' UNION ALL
  SELECT 'Spider-Man: Brand New Day', 'Sci-Fi' UNION ALL
  SELECT 'The Amazing Spider-Man', 'Action' UNION ALL
  SELECT 'The Amazing Spider-Man', 'Adventure' UNION ALL
  SELECT 'The Amazing Spider-Man', 'Sci-Fi' UNION ALL
  SELECT 'Dune: Part Two', 'Sci-Fi' UNION ALL
  SELECT 'Dune: Part Two', 'Adventure' UNION ALL
  SELECT 'Dune: Part Two', 'Drama' UNION ALL
  SELECT 'The Hobbit: An Unexpected Journey', 'Adventure' UNION ALL
  SELECT 'The Hobbit: An Unexpected Journey', 'Fantasy' UNION ALL
  SELECT 'Shutter Island', 'Mystery' UNION ALL
  SELECT 'Shutter Island', 'Thriller' UNION ALL
  SELECT 'Shutter Island', 'Drama'
) x
JOIN Movie m ON m.title = x.title
JOIN Genre g ON g.name  = x.genre;


INSERT INTO Movie_country (movie_id, country_code)
SELECT m.movie_id, x.country_code
FROM (
  SELECT 'How to Train Your Dragon' AS title, 'US' AS country_code UNION ALL
  SELECT 'Spider-Man: Brand New Day', 'US' UNION ALL
  SELECT 'The Amazing Spider-Man', 'US' UNION ALL
  SELECT 'Dune: Part Two', 'US' UNION ALL
  SELECT 'The Hobbit: An Unexpected Journey', 'US' UNION ALL
  SELECT 'The Hobbit: An Unexpected Journey', 'NZ' UNION ALL
  SELECT 'Shutter Island', 'US'
) x
JOIN Movie m ON m.title = x.title;


INSERT INTO Movie_language (movie_id, language_code)
SELECT movie_id, 'en' FROM Movie
UNION ALL
SELECT movie_id, 'ua' FROM Movie;