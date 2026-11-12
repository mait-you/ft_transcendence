import bcrypt from "bcrypt";

import { prisma } from "../src/config/prisma.js";

async function main() {
	console.log("Starting database seeding...");

	const password = process.env.SEED_PASSWORD;

	if (!password) {
		throw new Error("SEED_PASSWORD environment variable is not defined!");
	}

	const hashedPassword = await bcrypt.hash(password, 10);

	const users = [
		{
			email: "admin@email.com",
			hashed_password: hashedPassword,
			display_name: "admin_name",
			avatar_url: "https://api.dicebear.com/7.x/bottts/svg?seed=admin",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "ADMIN" as const,
		},
		{
			email: "organizer@email.com",
			hashed_password: hashedPassword,
			display_name: "organizer_name",
			avatar_url: "https://api.dicebear.com/7.x/bottts/svg?seed=organizer",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "ORGANIZER" as const,
		},
		{
			email: "organizer2@email.com",
			hashed_password: hashedPassword,
			display_name: "organizer2",
			avatar_url: "https://api.dicebear.com/7.x/bottts/svg?seed=organizer2",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "ORGANIZER" as const,
		},
		{
			email: "user@email.com",
			hashed_password: hashedPassword,
			display_name: "user",
			avatar_url: "https://api.dicebear.com/7.x/bottts/svg?seed=user",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "USER" as const,
		},
		{
			email: "user2@email.com",
			hashed_password: hashedPassword,
			display_name: "user2",
			avatar_url: "https://api.dicebear.com/7.x/bottts/svg?seed=user2",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "USER" as const,
		},
	];

	for (const user of users) {
		await prisma.users.upsert({
			where: { email: user.email },
			update: user,
			create: user,
		});
	}

	console.log(`Seeded ${users.length} users`);

	const categories = [
		{
			categorie_name: "Tech & Coding",
			categorie_desc: "Workshops, hackathons, and software engineering meetups.",
		},
		{
			categorie_name: "Gaming & Esports",
			categorie_desc: "Competitive tournaments, retro gaming, and casual LAN parties.",
		},
		{
			categorie_name: "Design & Creativity",
			categorie_desc: "UI design, prototyping, and creative workshops.",
		},
		{
			categorie_name: "Career & Networking",
			categorie_desc: "Career workshops, portfolio reviews, and networking events.",
		},
		{
			categorie_name: "Sports & Wellness",
			categorie_desc: "Sports tournaments and wellness activities.",
		},
	];

	for (const category of categories) {
		await prisma.categories.upsert({
			where: { categorie_name: category.categorie_name },
			update: category,
			create: category,
		});
	}

	console.log(`Seeded ${categories.length} categories`);

	const organizer = await prisma.users.findUnique({
		where: { email: "organizer@email.com" },
	});
	const organizer2 = await prisma.users.findUnique({
		where: { email: "organizer2@email.com" },
	});

	const [techCategory, gamingCategory, designCategory, careerCategory, sportsCategory] =
		await Promise.all(
			categories.map(({ categorie_name }) =>
				prisma.categories.findUnique({ where: { categorie_name } }),
			),
		);

	if (
		!organizer ||
		!organizer2 ||
		!techCategory ||
		!gamingCategory ||
		!designCategory ||
		!careerCategory ||
		!sportsCategory
	) {
		throw new Error("Organizers or categories not found for event seeding");
	}

	const covers = {
		hackathon: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
		sports: "https://images.unsplash.com/photo-1534158914592-062992fbe900",
		meetup: "https://images.unsplash.com/photo-1556761175-4b46a572b786",
	};

	const events = [
		{
			title: "1337 Hackathon",
			event_desc: "A 48-hour challenge building web platform",
			cover_image: covers.hackathon,
			start_date: new Date("2026-09-15T10:00:00Z"),
			end_date: new Date("2026-09-18T10:00:00Z"),
			event_location: "1337 Khouribga - Lab Room",
			event_capacity: 50,
			price: 0,
			organizer_id: organizer.id,
			category_id: techCategory.id,
		},
		{
			title: "Ping Pong Championship 2026",
			event_desc:
				"Annual single-elimination table tennis tournament with prizes for top 3 finalists.",
			cover_image: covers.sports,
			start_date: new Date("2026-12-20T18:00:00Z"),
			end_date: new Date("2026-12-23T18:00:00Z"),
			event_location: "1337 Khouribga - Sports Area in Dorms",
			event_capacity: 32,
			price: 5,
			organizer_id: organizer2.id,
			category_id: gamingCategory.id,
		},
		{
			title: "Open Source Day 2026",
			event_desc:
				"A community day celebrating open source contributions, with live demos and mentoring sessions.",
			cover_image: covers.meetup,
			start_date: new Date("2026-12-01T09:00:00Z"),
			end_date: new Date("2026-12-06T09:00:00Z"),
			event_location: "1337 Khouribga - Main Hall",
			event_capacity: 100,
			price: 0,
			organizer_id: organizer2.id,
			category_id: techCategory.id,
		},
		{
			title: "Figma UI Design Workshop",
			event_desc: "Design a mobile event page and turn it into a clickable prototype.",
			cover_image: covers.meetup,
			start_date: new Date("2027-01-09T10:00:00Z"),
			end_date: new Date("2027-01-09T13:00:00Z"),
			event_location: "1337 Khouribga - Lab Room",
			event_capacity: 30,
			price: 0,
			organizer_id: organizer.id,
			category_id: designCategory.id,
		},
		{
			title: "Poster Design Challenge",
			event_desc: "Create an event poster in two hours and get feedback from other teams.",
			cover_image: covers.hackathon,
			start_date: new Date("2027-01-16T14:00:00Z"),
			end_date: new Date("2027-01-16T17:00:00Z"),
			event_location: "1337 Khouribga - Main Hall",
			event_capacity: 40,
			price: 0,
			organizer_id: organizer2.id,
			category_id: designCategory.id,
		},
		{
			title: "Developer Portfolio Review",
			event_desc: "Bring your portfolio and get feedback on how you present your projects.",
			cover_image: covers.meetup,
			start_date: new Date("2027-01-23T10:00:00Z"),
			end_date: new Date("2027-01-23T12:00:00Z"),
			event_location: "1337 Khouribga - Lab Room",
			event_capacity: 25,
			price: 0,
			organizer_id: organizer.id,
			category_id: careerCategory.id,
		},
		{
			title: "Tech Career Meetup",
			event_desc: "Meet local developers and ask them about internships and first jobs.",
			cover_image: covers.meetup,
			start_date: new Date("2027-01-30T15:00:00Z"),
			end_date: new Date("2027-01-30T18:00:00Z"),
			event_location: "1337 Khouribga - Main Hall",
			event_capacity: 80,
			price: 0,
			organizer_id: organizer2.id,
			category_id: careerCategory.id,
		},
		{
			title: "Campus Futsal Cup",
			event_desc: "Join a five-a-side team and compete in a one-day futsal tournament.",
			cover_image: covers.sports,
			start_date: new Date("2027-02-06T09:00:00Z"),
			end_date: new Date("2027-02-06T17:00:00Z"),
			event_location: "1337 Khouribga - Sports Area in Dorms",
			event_capacity: 60,
			price: 10,
			organizer_id: organizer.id,
			category_id: sportsCategory.id,
		},
		{
			title: "Campus Morning Walk",
			event_desc: "Take a relaxed group walk around campus and meet other students.",
			cover_image: covers.sports,
			start_date: new Date("2027-02-13T08:00:00Z"),
			end_date: new Date("2027-02-13T09:30:00Z"),
			event_location: "1337 Khouribga - Main Entrance",
			event_capacity: 35,
			price: 0,
			organizer_id: organizer2.id,
			category_id: sportsCategory.id,
		},
	];

	for (const event of events) {
		const existing = await prisma.events.findFirst({
			where: { title: event.title },
		});

		if (!existing) {
			await prisma.events.create({
				data: {
					...event,
					remaining_tickets: event.event_capacity,
					is_published: true,
					event_status: "published",
				},
			});
		}
	}

	console.log(`Ensured ${events.length} seed events exist`);
	console.log("Seeding completed successfully!");
}

try {
	await main();
} catch (err) {
	console.error("Seeding error:", err);
	process.exitCode = 1;
} finally {
	await prisma.$disconnect();
}
