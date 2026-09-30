const events = [
	{
		id: "f558c96f-128a-497d-848d-22b6bc7c4002",
		title: "Open Source Day 2026",
		event_desc:
			"A community day celebrating open source contributions, with live demos and mentoring sessions.",
		cover_image:
			"https://images.unsplash.com/photo-1556761175-4b46a572b786",
		event_date: "2026-12-01T09:00:00.000Z",
		event_location: "1337 Khouribga - Main Hall",
		price: "0.00",
		is_published: true,
		categorie_name: "Tech & Coding",
		organizer_name: "Abdelali",
		organizer_avatar:
			"https://api.dicebear.com/7.x/bottts/svg?seed=abdelali",
		organizer_email: "abdelali@gmail.com",
	},
	{
		id: "a21e7f31-4c8b-4c91-9f21-7b8e2d5a1001",
		title: "Morocco Tech Summit",
		event_desc:
			"A technology conference focused on web development, artificial intelligence, and modern software engineering.",
		cover_image:
			"https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
		event_date: "2026-10-15T14:00:00.000Z",
		event_location: "Technopark Casablanca",
		price: "25.00",
		is_published: true,
		categorie_name: "Technology",
		organizer_name: "Youssef",
		organizer_avatar:
			"https://api.dicebear.com/7.x/bottts/svg?seed=youssef",
		organizer_email: "youssef@gmail.com",
	},
	{
		id: "b73c9d42-6a15-4e28-8c54-3f92d1b70002",
		title: "React Developers Meetup",
		event_desc:
			"A meetup for React developers to share knowledge, discuss best practices, and build projects together.",
		cover_image:
			"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
		event_date: "2026-11-08T16:00:00.000Z",
		event_location: "1337 Khouribga - Workshop Room",
		price: "10.00",
		is_published: true,
		categorie_name: "Web Development",
		organizer_name: "Mohamed",
		organizer_avatar:
			"https://api.dicebear.com/7.x/bottts/svg?seed=mohamed",
		organizer_email: "mohamed@gmail.com",
	},
	{
		id: "c84d2e53-7b26-4f39-9a65-4e83f2c80003",
		title: "Design & Creativity Expo",
		event_desc:
			"An exhibition showcasing digital design, illustration, photography, and creative technology.",
		cover_image:
			"https://images.unsplash.com/photo-1540575467063-178a50c2df87",
		event_date: "2026-10-25T10:30:00.000Z",
		event_location: "Rabat Convention Center",
		price: "15.00",
		is_published: true,
		categorie_name: "Design",
		organizer_name: "Sara",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=sara",
		organizer_email: "sara@gmail.com",
	},
	{
		id: "d95f3a64-8c37-405a-ab76-5f94e3d90004",
		title: "AI & Machine Learning Workshop",
		event_desc:
			"An introductory workshop covering machine learning concepts, AI tools, and practical examples.",
		cover_image:
			"https://images.unsplash.com/photo-1485827404703-89b55fcc595e",
		event_date: "2026-12-12T13:00:00.000Z",
		event_location: "UM6P Benguerir - Innovation Center",
		price: "30.00",
		is_published: true,
		categorie_name: "Artificial Intelligence",
		organizer_name: "Omar",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=omar",
		organizer_email: "omar@gmail.com",
	},
	{
		id: "e16a4b75-9d48-416b-bc87-6a05f4ea0005",
		title: "Startup Networking Night",
		event_desc:
			"An evening for entrepreneurs, developers, investors, and students to connect and exchange ideas.",
		cover_image:
			"https://images.unsplash.com/photo-1511632765486-a01980e01a18",
		event_date: "2026-11-20T18:30:00.000Z",
		event_location: "Casablanca Marina",
		price: "20.00",
		is_published: true,
		categorie_name: "Business",
		organizer_name: "Imane",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=imane",
		organizer_email: "imane@gmail.com",
	},
	{
		id: "f27b5c86-0e59-427c-cd98-7b16a5fb0006",
		title: "Gaming Community Tournament",
		event_desc:
			"A competitive gaming tournament featuring multiple games, live matches, and community activities.",
		cover_image:
			"https://images.unsplash.com/photo-1542751371-adc38448a05e",
		event_date: "2026-10-31T15:00:00.000Z",
		event_location: "Khouribga Esports Arena",
		price: "5.00",
		is_published: true,
		categorie_name: "Gaming",
		organizer_name: "Hamza",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=hamza",
		organizer_email: "hamza@gmail.com",
	},
	{
		id: "a18f2c91-7d43-4b62-9e15-8c37a1d20007",
		title: "Frontend Future 2026",
		event_desc:
			"A conference exploring modern frontend development, performance, accessibility, and user experience.",
		cover_image:
			"https://images.unsplash.com/photo-1497366754035-f200968a6e72",
		event_date: "2026-11-03T09:00:00.000Z",
		event_location: "1337 Khouribga - Main Hall",
		price: "20.00",
		is_published: true,
		categorie_name: "Web Development",
		organizer_name: "Amine",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=amine",
		organizer_email: "amine@gmail.com",
	},
	{
		id: "b29e3d82-8e54-4c73-af26-9d48b2e30008",
		title: "Cybersecurity Awareness Day",
		event_desc:
			"A practical event covering cybersecurity basics, online safety, privacy, and secure development.",
		cover_image:
			"https://images.unsplash.com/photo-1563013544-824ae1b704d3",
		event_date: "2026-11-10T10:00:00.000Z",
		event_location: "Rabat Digital Center",
		price: "0.00",
		is_published: true,
		categorie_name: "Cybersecurity",
		organizer_name: "Karim",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=karim",
		organizer_email: "karim@gmail.com",
	},
	{
		id: "c37a4e93-9f65-4d84-b037-1e59c3f40009",
		title: "Photography Weekend",
		event_desc:
			"A creative weekend for photographers with outdoor sessions, workshops, and portfolio reviews.",
		cover_image:
			"https://images.unsplash.com/photo-1452780212940-6f5c0d14d848",
		event_date: "2026-11-14T08:30:00.000Z",
		event_location: "Marrakech Creative Space",
		price: "35.00",
		is_published: true,
		categorie_name: "Photography",
		organizer_name: "Nadia",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=nadia",
		organizer_email: "nadia@gmail.com",
	},
	{
		id: "d48b5fa4-0a76-4e95-c148-2f6ad4e50010",
		title: "Open Source Hackathon",
		event_desc:
			"A 24-hour hackathon where developers collaborate on open source projects and innovative ideas.",
		cover_image:
			"https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
		event_date: "2026-11-21T09:00:00.000Z",
		event_location: "1337 Khouribga - Lab 01",
		price: "0.00",
		is_published: true,
		categorie_name: "Hackathon",
		organizer_name: "Reda",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=reda",
		organizer_email: "reda@gmail.com",
	},
	{
		id: "e59c6ab5-1b87-4fa6-d259-3a7be5f60011",
		title: "Music & Arts Festival",
		event_desc:
			"A live festival featuring local musicians, artists, food vendors, and creative performances.",
		cover_image:
			"https://images.unsplash.com/photo-1506157786151-b8491531f063",
		event_date: "2026-12-05T17:00:00.000Z",
		event_location: "Casablanca Cultural Park",
		price: "45.00",
		is_published: true,
		categorie_name: "Music",
		organizer_name: "Lina",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=lina",
		organizer_email: "lina@gmail.com",
	},
	{
		id: "f61d7bc6-2c98-4fb7-e36a-4b8cf6a70012",
		title: "Cloud Computing Workshop",
		event_desc:
			"A hands-on workshop introducing cloud infrastructure, containers, deployment, and DevOps practices.",
		cover_image:
			"https://images.unsplash.com/photo-1451187580459-43490279c0fa",
		event_date: "2026-12-08T14:00:00.000Z",
		event_location: "Technopark Rabat",
		price: "25.00",
		is_published: true,
		categorie_name: "Cloud & DevOps",
		organizer_name: "Mehdi",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=mehdi",
		organizer_email: "mehdi@gmail.com",
	},
	{
		id: "a72e8cd7-3d09-40c8-f47b-5c9da8b80013",
		title: "Student Innovation Day",
		event_desc:
			"A student-focused event presenting innovative projects, prototypes, and technology ideas.",
		cover_image:
			"https://images.unsplash.com/photo-1523240795612-9a054b0db644",
		event_date: "2026-12-15T09:30:00.000Z",
		event_location: "UM6P Benguerir",
		price: "0.00",
		is_published: true,
		categorie_name: "Education",
		organizer_name: "Salma",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=salma",
		organizer_email: "salma@gmail.com",
	},
	{
		id: "b83f9de8-4e10-41d9-a58c-6daeb9c90014",
		title: "Food & Culture Expo",
		event_desc:
			"Discover Moroccan cuisine, international food, traditional recipes, and cultural experiences.",
		cover_image:
			"https://images.unsplash.com/photo-1515003197210-e0cd71810b5f",
		event_date: "2026-12-19T11:00:00.000Z",
		event_location: "Marrakech Expo Center",
		price: "15.00",
		is_published: true,
		categorie_name: "Food & Culture",
		organizer_name: "Hajar",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=hajar",
		organizer_email: "hajar@gmail.com",
	},
	{
		id: "c94eaf09-5f21-42ea-b69d-7ebfca001015",
		title: "JavaScript Masterclass",
		event_desc:
			"An advanced JavaScript session covering modern patterns, performance, asynchronous programming, and testing.",
		cover_image:
			"https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
		event_date: "2026-12-22T13:30:00.000Z",
		event_location: "1337 Khouribga - Conference Room",
		price: "18.00",
		is_published: true,
		categorie_name: "Programming",
		organizer_name: "Anas",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=anas",
		organizer_email: "anas@gmail.com",
	},
	{
		id: "d05fb01a-6a32-43fb-c78e-8fc0db011016",
		title: "Winter Gaming Night",
		event_desc:
			"An evening of competitive games, tournaments, multiplayer challenges, and community activities.",
		cover_image:
			"https://images.unsplash.com/photo-1593305841991-05c297ba4575",
		event_date: "2026-12-27T18:00:00.000Z",
		event_location: "Khouribga Gaming Arena",
		price: "10.00",
		is_published: true,
		categorie_name: "Gaming",
		organizer_name: "Ayoub",
		organizer_avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=ayoub",
		organizer_email: "ayoub@gmail.com",
	},
];

export default events;
