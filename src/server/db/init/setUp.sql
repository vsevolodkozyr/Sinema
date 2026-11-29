CREATE TABLE Age_rating (
    age_rating_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    code          VARCHAR(10)  NOT NULL,           
    PRIMARY KEY (age_rating_id),
    CONSTRAINT uq_age_rating_code UNIQUE (code),
    CONSTRAINT ck_age_rating_code CHECK (CHAR_LENGTH(TRIM(code)) > 0)
) ENGINE=InnoDB;

CREATE TABLE Genre (
    genre_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    name     VARCHAR(50)  NOT NULL,
    PRIMARY KEY (genre_id),
    CONSTRAINT uq_genre_name UNIQUE (name),
    CONSTRAINT ck_genre_name CHECK (CHAR_LENGTH(TRIM(name)) > 0)
) ENGINE=InnoDB;

CREATE TABLE Movie (
    movie_id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
    title            VARCHAR(255) NOT NULL,
    description      TEXT         NULL,
    duration_minutes SMALLINT UNSIGNED NOT NULL,
    release_date     DATE         NOT NULL,
    age_rating_id    INT UNSIGNED NOT NULL,
    poster_url       VARCHAR(500) NULL,
    trailer_url      VARCHAR(500) NULL,
    PRIMARY KEY (movie_id),
    CONSTRAINT fk_movie_age_rating
        FOREIGN KEY (age_rating_id) REFERENCES Age_rating (age_rating_id)
        ON DELETE RESTRICT ON UPDATE RESTRICT,
    CONSTRAINT ck_movie_title    CHECK (CHAR_LENGTH(TRIM(title)) > 0),
    CONSTRAINT ck_movie_duration CHECK (duration_minutes BETWEEN 1 AND 600),
    CONSTRAINT ck_movie_poster   CHECK (poster_url  IS NULL OR poster_url  REGEXP '^https?://'),
    CONSTRAINT ck_movie_trailer  CHECK (trailer_url IS NULL OR trailer_url REGEXP '^https?://'),
    INDEX idx_movie_age_rating (age_rating_id),
    INDEX idx_movie_release_date (release_date),
    INDEX idx_movie_title (title)
) ENGINE=InnoDB;

CREATE TABLE Movie_genre (
    movie_id INT UNSIGNED NOT NULL,
    genre_id INT UNSIGNED NOT NULL,
    PRIMARY KEY (movie_id, genre_id),               
    CONSTRAINT fk_movie_genre_movie
        FOREIGN KEY (movie_id) REFERENCES Movie (movie_id)
        ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT fk_movie_genre_genre
        FOREIGN KEY (genre_id) REFERENCES Genre (genre_id)
        ON DELETE RESTRICT ON UPDATE RESTRICT,
    INDEX idx_movie_genre_genre (genre_id)
) ENGINE=InnoDB;

CREATE TABLE Movie_country (
    movie_id     INT UNSIGNED NOT NULL,
    country_code CHAR(2)      NOT NULL,             
    PRIMARY KEY (movie_id, country_code),
    CONSTRAINT fk_movie_country_movie
        FOREIGN KEY (movie_id) REFERENCES Movie (movie_id)
        ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT ck_movie_country_code
        CHECK (REGEXP_LIKE(country_code, '^[A-Z]{2}$', 'c'))
) ENGINE=InnoDB;

CREATE TABLE Movie_language (
    movie_language_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    movie_id          INT UNSIGNED NOT NULL,
    language_code     VARCHAR(10)  NOT NULL,        
    is_active         TINYINT(1)   NOT NULL DEFAULT 1,
    PRIMARY KEY (movie_language_id),
    CONSTRAINT uq_movie_language UNIQUE (movie_id, language_code),
    CONSTRAINT fk_movie_language_movie
        FOREIGN KEY (movie_id) REFERENCES Movie (movie_id)
        ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT ck_movie_language_code
        CHECK (REGEXP_LIKE(language_code, '^[a-z]{2,3}(-[A-Z]{2})?$', 'c')),
    CONSTRAINT ck_movie_language_active CHECK (is_active IN (0, 1))
) ENGINE=InnoDB;