INSERT INTO users (
	email,
	hashed_password,
	display_name,
	avatar_url,
	bio,
	user_lang,
	user_role
	)
	VALUES
		('mofouzi@student.1337.ma', '$2b$10$V1cYEVwDvxOHx4HNCjkhX.pTRbcHEF535wp/5bpxp6SYoClWM0d46', 'monir', 'https://api.dicebear.com/7.x/bottts/svg?seed=mofouzi', 'Event platform administrator responsible for managing events, users, organizers.', 'en', 'ADMIN'),
		('mait-you@student.1337.ma', '$2b$10$V1cYEVwDvxOHx4HNCjkhX.pTRbcHEF535wp/5bpxp6SYoClWM0d46', 'mohammed', 'https://api.dicebear.com/7.x/bottts/svg?seed=maityou', 'lorm epsum.', 'en', 'ORGANIZER'),
		('abdelali@student.1337.ma', '$2b$10$V1cYEVwDvxOHx4HNCjkhX.pTRbcHEF535wp/5bpxp6SYoClWM0d46', 'Abdelali', 'https://api.dicebear.com/7.x/bottts/svg?seed=abdelali', 'lorm epsum.', 'en', 'ORGANIZER'),
		('muidbell@student.1337.ma', '$2b$10$V1cYEVwDvxOHx4HNCjkhX.pTRbcHEF535wp/5bpxp6SYoClWM0d46', 'Mustapha', 'https://api.dicebear.com/7.x/bottts/svg?seed=muidbell', 'lorm epsum.', 'en', 'USER'),
		('ariyad@student.1337.ma', '$2b$10$V1cYEVwDvxOHx4HNCjkhX.pTRbcHEF535wp/5bpxp6SYoClWM0d46', 'riyad', 'https://api.dicebear.com/7.x/bottts/svg?seed=ariyad', 'lorm epsum.', 'en', 'USER')
		ON CONFLICT (email) DO NOTHING;

INSERT INTO categories (categorie_name, categorie_desc) VALUES
('Tech & Coding', 'Workshops, hackathons, and software engineering meetups.'),
('Gaming & Esports', 'Competitive tournaments, retro gaming, and casual LAN parties.')
ON CONFLICT (categorie_name) DO NOTHING;


INSERT INTO events (
	title,
	event_desc,
	cover_image,
	event_date,
	event_location,
	event_capacity,
	price,
	is_published,
	organizer_id,
	category_id
	)
	VALUES (
	'1337 Hackathon',
	'A 48-hour challenge building web platform',
	'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
	'2026-09-15 10:00:00+00',
	'1337 Khouribga - Lab Room',
	50,
	0.00,
	TRUE,
	(SELECT id FROM users WHERE email = 'mait-you@student.1337.ma' LIMIT 1),
	(SELECT id FROM categories WHERE categorie_name = 'Tech & Coding' LIMIT 1)
),
(
	'Ping Pong Championship 2026',
	'Annual single-elimination table tennis tournament with prizes for top 3 finalists.',
	'https://images.unsplash.com/photo-1534158914592-062992fbe900',
	'2026-09-20 18:00:00+00',
	'1337 Khouribga - Sports Area in Dorms',
	32,
	5.00,
	TRUE,
	(SELECT id FROM users WHERE email = 'abdelali@student.1337.ma' LIMIT 1),
	(SELECT id FROM categories WHERE categorie_name = 'Gaming & Esports' LIMIT 1)
);