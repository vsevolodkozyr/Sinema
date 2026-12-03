-- Sinema demo data | MySQL 8.0.16+ | run after schema + integrity scripts
-- Existing catalogue: movie IDs 1..9 from the supplied Workbench screenshots.
-- Run ONCE in a local development DB with the 11 non-catalogue tables empty.
-- No existing data is deleted or overwritten. All DML rolls back on error.
-- If your database name differs, select it here instead.
USE sinema;
SET SESSION time_zone = '+00:00';

-- Do not run while the application is writing to the database.
-- Run via MySQL Workbench / mysql CLI (DELIMITER is a client command).
DELIMITER $$
CREATE PROCEDURE seed_sinema_demo_v1()
BEGIN
    DECLARE v_now DATETIME(3);
    DECLARE v_base DATE;
    DECLARE v_expected INT;
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;

    START TRANSACTION;
    SET v_now = UTC_TIMESTAMP(3);
    SET v_base = DATE_ADD(DATE(v_now), INTERVAL 1 DAY);

    -- Guard against accidental reruns and overwriting a populated database.
    IF EXISTS (SELECT 1 FROM cinema) OR EXISTS (SELECT 1 FROM screen_type)
       OR EXISTS (SELECT 1 FROM hall) OR EXISTS (SELECT 1 FROM seat_type)
       OR EXISTS (SELECT 1 FROM seat) OR EXISTS (SELECT 1 FROM showtime)
       OR EXISTS (SELECT 1 FROM ticket_category) OR EXISTS (SELECT 1 FROM showtime_price)
       OR EXISTS (SELECT 1 FROM `user`) OR EXISTS (SELECT 1 FROM booking)
       OR EXISTS (SELECT 1 FROM ticket) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'SEED_REQUIRES_11_EMPTY_TABLES';
    END IF;

    SELECT COUNT(*) INTO v_expected FROM movie WHERE movie_id BETWEEN 1 AND 9;
    IF v_expected <> 9 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'EXPECTED_MOVIE_IDS_1_TO_9';
    END IF;

    -- 1. Fill missing language versions only, preserving existing IDs and rows.
    -- English for all nine; Ukrainian (uk) for movies 7..9.
    -- Existing 'ua' values are deliberately not changed by this seed.
    INSERT INTO movie_language (movie_id, language_code, is_active)
    SELECT m.movie_id, l.code, 1
    FROM movie m
    CROSS JOIN (SELECT 'en' AS code UNION ALL SELECT 'uk') l
    LEFT JOIN movie_language ml ON ml.movie_id = m.movie_id AND ml.language_code = l.code
    WHERE m.movie_id BETWEEN 1 AND 9
      AND (l.code = 'en' OR m.movie_id >= 7)
      AND ml.movie_language_id IS NULL;

    IF EXISTS (SELECT 1 FROM movie m
        WHERE m.movie_id BETWEEN 1 AND 9 AND NOT EXISTS (
            SELECT 1 FROM movie_language ml WHERE ml.movie_id=m.movie_id
              AND ml.language_code='en' AND ml.is_active=1)) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'ACTIVE_ENGLISH_VERSION_REQUIRED';
    END IF;

    -- 2. Reference data. IDs are explicit only for the initially empty tables.
    INSERT INTO screen_type (screen_type_id, name) VALUES
        (1, '2D'), (2, '3D'), (3, 'IMAX'), (4, '4DX'), (5, 'Dolby Cinema');

    INSERT INTO seat_type (seat_type_id, name) VALUES
        (1, 'Standard'), (2, 'Premium'), (3, 'Recliner'),
        (4, 'Accessible'), (5, 'Companion');

    INSERT INTO ticket_category (category_id, name, description) VALUES
        (1, 'Adult', 'Regular admission'),
        (2, 'Child', 'Child admission; age rules apply'),
        (3, 'Student', 'Student concession'),
        (4, 'Senior', 'Senior concession'),
        (5, 'Discount', 'Other eligible concession');

    -- 3. Fictional cinema locations; no real contact details.
    INSERT INTO cinema (cinema_id, location, name, address, phone, email, timezone, is_active) VALUES
        (1, 'Kyiv', 'Sinema City Center', 'Demo address 1, Kyiv', NULL, 'kyiv@example.test', 'Europe/Kyiv', 1),
        (2, 'Lviv', 'Sinema Old Town', 'Demo address 2, Lviv', NULL, 'lviv@example.test', 'Europe/Kyiv', 1),
        (3, 'Odesa', 'Sinema Seaside', 'Demo address 3, Odesa', NULL, 'odesa@example.test', 'Europe/Kyiv', 1),
        (4, 'Dnipro', 'Sinema Riverside', 'Demo address 4, Dnipro', NULL, 'dnipro@example.test', 'Europe/Kyiv', 1),
        (5, 'Kharkiv', 'Sinema Archive', 'Demo address 5, Kharkiv', NULL, 'kharkiv@example.test', 'Europe/Kyiv', 0);

    INSERT INTO hall (hall_id, cinema_id, name, description, screen_type_id, is_active) VALUES
        (1, 1, 'Hall 1', 'Main hall, 8 rows of 12 seats', 1, 1),
        (2, 1, 'Hall 2', '3D hall, 7 rows of 10 seats', 2, 1),
        (3, 2, 'Hall 1', 'Large-format hall, 9 rows of 12 seats', 3, 1),
        (4, 2, 'Hall 2', 'Compact hall, 6 rows of 8 seats', 4, 1),
        (5, 3, 'Hall 1', 'Premium sound, 8 rows of 10 seats', 5, 1),
        (6, 4, 'Hall 1', 'Main hall, 7 rows of 12 seats', 1, 1),
        (7, 1, 'Hall 3', 'Closed for maintenance', 1, 0),
        (8, 5, 'Hall 1', 'Inactive cinema', 1, 0);

    -- 4. Physical seats. Generate actual rows rather than storing capacity.
    -- A last seat is disabled in every active hall; D1/D2 are accessible/companion.
    INSERT INTO seat (hall_id, row_label, seat_number, seat_type_id, is_active)
    SELECT h.hall_id, CHAR(64+r.n USING ascii), s.n,
        CASE WHEN r.n=4 AND s.n=1 THEN 4
             WHEN r.n=4 AND s.n=2 THEN 5
             WHEN r.n=h.rows_count THEN 3
             WHEN r.n=h.rows_count-1 THEN 2 ELSE 1 END,
        CASE WHEN h.hall_id >= 7 OR (r.n=1 AND s.n=h.seats_per_row) THEN 0 ELSE 1 END
    FROM (
        SELECT 1 hall_id,8 rows_count,12 seats_per_row UNION ALL
        SELECT 2,7,10 UNION ALL SELECT 3,9,12 UNION ALL SELECT 4,6,8 UNION ALL
        SELECT 5,8,10 UNION ALL SELECT 6,7,12 UNION ALL SELECT 7,5,8 UNION ALL SELECT 8,5,8
    ) h
    CROSS JOIN (SELECT 1 n UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL
        SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) r
    CROSS JOIN (SELECT 1 n UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL
        SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9 UNION ALL
        SELECT 10 UNION ALL SELECT 11 UNION ALL SELECT 12) s
    WHERE r.n <= h.rows_count AND s.n <= h.seats_per_row
    ORDER BY h.hall_id,r.n,s.n;

    -- 5. Four scheduled showtimes per movie, in two different cinemas/halls.
    -- All dates >= tomorrow UTC and >= the existing release_date.
    -- Alternating date parity separates movies 1..6 from movies 7..9;
    -- the two daily time windows are 11h apart, longer than the 600m duration cap.
    -- Showtime IDs = movie_id*10+slot. Slots 1/2 morning, 3/4 evening.
    INSERT INTO showtime (showtime_id, movie_language_id, hall_id, starts_at, status)
    SELECT x.movie_id*10+p.slot,
        CASE WHEN p.slot>=3 THEN COALESCE(uk.movie_language_id,en.movie_language_id)
             ELSE en.movie_language_id END,
        CASE WHEN p.slot<=2 THEN 1+MOD(x.movie_id-1,6) ELSE 1+MOD(x.movie_id+1,6) END,
        TIMESTAMP(DATE_ADD(x.first_day, INTERVAL p.day_offset DAY), p.start_time), 'Scheduled'
    FROM (
        SELECT m.movie_id, DATE_ADD(GREATEST(v_base,m.release_date), INTERVAL
            MOD(2 + IF(m.movie_id<=6,0,1) - MOD(TO_DAYS(GREATEST(v_base,m.release_date)),2),2) DAY) first_day
        FROM movie m WHERE m.movie_id BETWEEN 1 AND 9
    ) x
    JOIN movie_language en ON en.movie_id=x.movie_id AND en.language_code='en' AND en.is_active=1
    LEFT JOIN movie_language uk ON uk.movie_id=x.movie_id AND uk.language_code='uk' AND uk.is_active=1
    CROSS JOIN (
        SELECT 1 slot,0 day_offset,'08:00:00' start_time UNION ALL SELECT 2,2,'08:00:00' UNION ALL
        SELECT 3,0,'19:00:00' UNION ALL SELECT 4,2,'19:00:00'
    ) p
    ORDER BY x.movie_id,p.slot;

    -- Historical completed screenings with no sales: useful for zero-occupancy reports.
    -- Separate date parity still prevents collisions. Only already-released movies.
    INSERT INTO showtime (showtime_id, movie_language_id, hall_id, starts_at, status)
    SELECT m.movie_id*10+5, ml.movie_language_id, 1+MOD(m.movie_id-1,6),
        TIMESTAMP(DATE_SUB(DATE(v_now), INTERVAL IF(m.movie_id<=6,2,3) DAY),'12:00:00'), 'Completed'
    FROM movie m JOIN movie_language ml ON ml.movie_id=m.movie_id AND ml.language_code='en'
    WHERE m.movie_id BETWEEN 1 AND 9
      AND m.release_date <= DATE_SUB(DATE(v_now), INTERVAL IF(m.movie_id<=6,2,3) DAY);

    -- One cancelled screening for admin status filters (never bookable).
    INSERT INTO showtime (showtime_id, movie_language_id, hall_id, starts_at, status)
    SELECT 16, movie_language_id, hall_id, DATE_ADD(starts_at, INTERVAL 1 DAY), 'Cancelled'
    FROM showtime WHERE showtime_id=11;

    -- 6. Every active seat type in a screening's hall receives all 5 tariffs.
    -- Demo USD amounts; the database itself has no currency column.
    INSERT INTO showtime_price (showtime_id,seat_type_id,category_id,price,service_fee)
    SELECT st.showtime_id, types.seat_type_id, tc.category_id,
        10.00 + CASE h.screen_type_id WHEN 2 THEN 2.00 WHEN 3 THEN 5.00
                   WHEN 4 THEN 4.00 WHEN 5 THEN 3.00 ELSE 0.00 END
              + CASE types.seat_type_id WHEN 2 THEN 3.00 WHEN 3 THEN 6.00 ELSE 0.00 END
              + CASE tc.category_id WHEN 2 THEN -3.00 WHEN 3 THEN -2.00
                   WHEN 4 THEN -2.00 WHEN 5 THEN -4.00 ELSE 0.00 END
              + CASE WHEN HOUR(st.starts_at)>=18 THEN 2.00 ELSE 0.00 END,
        1.50
    FROM showtime st JOIN hall h ON h.hall_id=st.hall_id
    JOIN (SELECT DISTINCT hall_id,seat_type_id FROM seat WHERE is_active=1) types ON types.hall_id=h.hall_id
    CROSS JOIN ticket_category tc;

    -- 7. Local-only demonstration accounts. Argon2id hashes, not plaintext.
    -- Shared demo password: SinemaDemo!2026. Never deploy these accounts publicly.
    INSERT INTO `user` (user_id,username,email,password_hash,role,created_at) VALUES
        (1, 'demo_admin', 'demo_admin@example.test', '$argon2id$v=19$m=65536,t=3,p=4$HpopJjod0FGGy73XTFG9Zg$78O8D7UlN5d4A6tWxmE6qtkOKvuQn5vj5CP7wsh/XHU', 'admin', DATE_SUB(v_now, INTERVAL 30 DAY)),
        (2, 'demo_alex', 'demo_alex@example.test', '$argon2id$v=19$m=65536,t=3,p=4$swASGeb73U94ZOyHYshGig$y4kIq/6Br9fMs0Zxgb2pNJuYEh1PIkT3b/oyHJHyxSA', 'client', DATE_SUB(v_now, INTERVAL 30 DAY)),
        (3, 'demo_mia', 'demo_mia@example.test', '$argon2id$v=19$m=65536,t=3,p=4$kElMxYDk9gGXCMvDUGCChQ$IsPg/HanQn8apRO/qgt4Mos8Qqw32f4WiiMnlpCCWPM', 'client', DATE_SUB(v_now, INTERVAL 30 DAY)),
        (4, 'demo_sam', 'demo_sam@example.test', '$argon2id$v=19$m=65536,t=3,p=4$+dHEvFokArfJJLr4HEK3hA$Dr+Xx2YQeMcY2RhmFQ1dJjdYCK6x2QW7VpzlQUmkmtM', 'client', DATE_SUB(v_now, INTERVAL 30 DAY)),
        (5, 'demo_olivia', 'demo_olivia@example.test', '$argon2id$v=19$m=65536,t=3,p=4$3X2V4ohF6ZjpTClvnWehgA$I3LEqieBkIq93pdg7L9ug4Q+urUFratB4YHxFYK28ts', 'client', DATE_SUB(v_now, INTERVAL 30 DAY)),
        (6, 'demo_noah', 'demo_noah@example.test', '$argon2id$v=19$m=65536,t=3,p=4$qaar612I2qzlrk3nQ47bug$uh8ZxfSEtMxQfo5nsJTfjABgjIi0Pwe24nEQdip9IiY', 'client', DATE_SUB(v_now, INTERVAL 30 DAY)),
        (7, 'demo_ella', 'demo_ella@example.test', '$argon2id$v=19$m=65536,t=3,p=4$agjIxEsv6wLgB6xe5Mx4Rg$6H55TXQKvvu2vH3Z9+P0rSS7+74r5sSpV9dBqJmqZZ0', 'client', DATE_SUB(v_now, INTERVAL 30 DAY));

    -- 8. Reservations. IDs: showtime_id*10 + booking ordinal.
    -- Two paid groups on slot 1, one paid premium/recliner group on slot 3.
    -- Slot 2 and slot 4 remain empty for availability and zero-sales tests.
    -- Pending, Cancelled, Expired examples on movies 1,2,3 only.
    INSERT INTO booking (booking_id,user_id,showtime_id,contact_email,status,created_at)
    SELECT st.showtime_id*10+p.ordinal, u.user_id, st.showtime_id, u.email, 'Pending',
        CASE WHEN p.ordinal=5 THEN DATE_SUB(v_now,INTERVAL 1 DAY) ELSE v_now END
    FROM showtime st
    CROSS JOIN (SELECT 1 ordinal UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5) p
    JOIN `user` u ON u.user_id=2+MOD(FLOOR(st.showtime_id/10)+p.ordinal,6)
    WHERE st.status='Scheduled' AND (
        (MOD(st.showtime_id,10)=1 AND (p.ordinal<=2 OR FLOOR(st.showtime_id/10)<=3))
        OR (MOD(st.showtime_id,10)=3 AND p.ordinal=1)
    );

    -- 9. One ticket per selected physical seat. Copy tariffs, never hard-code ticket prices.
    -- Rows A/B sold, C pending, D cancelled, E expired; evening seats in rear row.
    -- Disjoint physical seats for all bookings on any one screening.
    INSERT INTO ticket (category_id,seat_id,booking_id,service_fee,status,price)
    SELECT sp.category_id, s.seat_id, b.booking_id, sp.service_fee, 'Reserved', sp.price
    FROM booking b JOIN showtime st ON st.showtime_id=b.showtime_id
    JOIN seat s ON s.hall_id=st.hall_id AND s.is_active=1
    JOIN showtime_price sp ON sp.showtime_id=st.showtime_id AND sp.seat_type_id=s.seat_type_id
       AND sp.category_id=CASE MOD(s.seat_number,6)
           WHEN 0 THEN 4 WHEN 3 THEN 2 WHEN 4 THEN 3 WHEN 5 THEN 5 ELSE 1 END
    WHERE (
        MOD(st.showtime_id,10)=1 AND (
            (MOD(b.booking_id,10)=1 AND s.row_label='A' AND s.seat_number<=4+MOD(FLOOR(st.showtime_id/10),3)) OR
            (MOD(b.booking_id,10)=2 AND s.row_label='B' AND s.seat_number<=3+MOD(FLOOR(st.showtime_id/10),5)) OR
            (MOD(b.booking_id,10)=3 AND s.row_label='C' AND s.seat_number<=2) OR
            (MOD(b.booking_id,10)=4 AND s.row_label='D' AND s.seat_number BETWEEN 3 AND 4) OR
            (MOD(b.booking_id,10)=5 AND s.row_label='E' AND s.seat_number<=2)
        )
    ) OR (MOD(st.showtime_id,10)=3 AND s.seat_type_id=3 AND s.seat_number<=4);

    IF EXISTS (SELECT 1 FROM booking b WHERE NOT EXISTS (
        SELECT 1 FROM ticket t WHERE t.booking_id=b.booking_id)) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'SEED_EMPTY_BOOKING';
    END IF;

    -- 10. Follow real lifecycle: booking becomes Paid BEFORE tickets become Active.
    UPDATE booking SET status='Paid' WHERE MOD(booking_id,10) IN (1,2);
    UPDATE ticket t JOIN booking b ON b.booking_id=t.booking_id
    SET t.status='Active', t.ticket_code=LOWER(HEX(RANDOM_BYTES(32))), t.issued_at=v_now
    WHERE b.status='Paid';

    UPDATE booking SET status='Cancelled' WHERE MOD(booking_id,10)=4;
    UPDATE booking SET status='Expired' WHERE MOD(booking_id,10)=5;
    UPDATE ticket t JOIN booking b ON b.booking_id=t.booking_id
    SET t.status='Cancelled', t.deactivated_at=v_now
    WHERE b.status IN ('Cancelled','Expired');

    -- Final integrity audit: no two blocking tickets for the same seat/showtime.
    IF EXISTS (SELECT 1 FROM ticket t JOIN booking b ON b.booking_id=t.booking_id
        WHERE t.status IN ('Active','Used') OR (t.status='Reserved' AND b.status='Pending')
        GROUP BY b.showtime_id,t.seat_id HAVING COUNT(*)>1) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'SEED_DOUBLE_BOOKING';
    END IF;

    COMMIT;
END$$
DELIMITER ;

CALL seed_sinema_demo_v1();
DROP PROCEDURE seed_sinema_demo_v1;

-- 11. Verify the inserted data.
SELECT 'cinema' AS table_name, COUNT(*) AS row_count FROM cinema
UNION ALL SELECT 'screen_type', COUNT(*) FROM screen_type
UNION ALL SELECT 'hall', COUNT(*) FROM hall
UNION ALL SELECT 'seat_type', COUNT(*) FROM seat_type
UNION ALL SELECT 'seat', COUNT(*) FROM seat
UNION ALL SELECT 'showtime', COUNT(*) FROM showtime
UNION ALL SELECT 'ticket_category', COUNT(*) FROM ticket_category
UNION ALL SELECT 'showtime_price', COUNT(*) FROM showtime_price
UNION ALL SELECT 'user', COUNT(*) FROM `user`
UNION ALL SELECT 'booking', COUNT(*) FROM booking
UNION ALL SELECT 'ticket', COUNT(*) FROM ticket;

SELECT m.movie_id,m.title,COUNT(st.showtime_id) AS upcoming_showtimes
FROM movie m LEFT JOIN movie_language ml ON ml.movie_id=m.movie_id
LEFT JOIN showtime st ON st.movie_language_id=ml.movie_language_id
    AND st.status='Scheduled' AND st.starts_at>UTC_TIMESTAMP(3)
WHERE m.movie_id BETWEEN 1 AND 9 GROUP BY m.movie_id,m.title ORDER BY m.movie_id;

SELECT status,COUNT(*) AS booking_count FROM booking GROUP BY status;
SELECT status,COUNT(*) AS ticket_count FROM ticket GROUP BY status;

-- No historical paid/Used tickets: current ticket INSERT trigger requires future
-- showtimes. Do not disable triggers or fabricate admission to bypass it.
-- Pending samples naturally expire according to your application's TTL.
