import { prisma } from "../src/config/prisma.js";

import bcrypt from "bcrypt";

async function main() {
	console.log("Starting database seeding...");

	const password = process.env.SEED_PASSWORD;

	if (!password) {
		throw new Error("SEED_PASSWORD environment variable is not defined!");
	}
	const saltRounds = 10;
	const hashedPassword = await bcrypt.hash(password, saltRounds);

	// 1. Seed Users
	const users = [
		{
			email: "admin@email.com",
			hashed_password: hashedPassword,
			username: "admin",
			display_name: "admin_name",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "ADMIN" as const,
		},
		{
			email: "admin2@email.com",
			hashed_password: hashedPassword,
			username: "admin2",
			display_name: "admin2_name",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "ADMIN" as const,
		},
		{
			email: "organizer@email.com",
			hashed_password: hashedPassword,
			username: "organizer",
			display_name: "organizer_name",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "ORGANIZER" as const,
		},
		{
			email: "organizer2@email.com",
			hashed_password: hashedPassword,
			display_name: "organizer2_name",
			username: "organizer2",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "ORGANIZER" as const,
		},
		{
			email: "mait-you@email.com",
			hashed_password: hashedPassword,
			username: "mait-you",
			display_name: "Mohamed Ait Youssef",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "USER" as const,
		},
		{
			email: "muidbell@email.com",
			hashed_password: hashedPassword,
			username: "muidbell",
			display_name: "Mustapha Idbella",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "USER" as const,
		},
		{
			email: "mofouzi@email.com",
			hashed_password: hashedPassword,
			username: "mofouzi",
			display_name: "Monir Fouzi",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "USER" as const,
		},
		{
			email: "ariyad@email.com",
			hashed_password: hashedPassword,
			username: "ariyad",
			display_name: "Abderrahmane Riyad",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "USER" as const,
		},
		{
			email: "nadia@email.com",
			hashed_password: hashedPassword,
			username: "nadia",
			display_name: "Nadia Fassi",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "USER" as const,
		},
		{
			email: "hamza@email.com",
			hashed_password: hashedPassword,
			username: "hamza",
			display_name: "Hamza Kettani",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "USER" as const,
		},
		{
			email: "leila@email.com",
			hashed_password: hashedPassword,
			username: "leila",
			display_name: "Leila Bennani",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "USER" as const,
		},
		{
			email: "tarik@email.com",
			hashed_password: hashedPassword,
			username: "tarik",
			display_name: "Tarik Ouazzani",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "USER" as const,
		},
		{
			email: "zineb@email.com",
			hashed_password: hashedPassword,
			username: "zineb",
			display_name: "Zineb Lahlou",
			bio: "lorm epsum.",
			user_lang: "en" as const,
			user_role: "USER" as const,
		},
		{
			email: "meriem@email.com",
			hashed_password: hashedPassword,
			username: "meriem",
			display_name: "Meriem Skalli",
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

	// 2. Seed Categories
	const categories = [
		{
			categorie_name: "Tech & Coding",
			categorie_desc: "Workshops, hackathons, and software engineering meetups.",
		},
		{
			categorie_name: "Gaming & Esports",
			categorie_desc: "Competitive tournaments, retro gaming, and casual LAN parties.",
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

	// 3. Lookup IDs for Foreign Keys
	const organizer = await prisma.users.findUnique({ where: { email: "organizer@email.com" } });
	const organizer2 = await prisma.users.findUnique({ where: { email: "organizer2@email.com" } });
	const techCategory = await prisma.categories.findUnique({
		where: { categorie_name: "Tech & Coding" },
	});
	const gamingCategory = await prisma.categories.findUnique({
		where: { categorie_name: "Gaming & Esports" },
	});

	if (!organizer || !organizer2 || !techCategory || !gamingCategory) {
		throw new Error("organizers or categories not found for event seeding");
	}

	// 4. Seed Events
	const events = [
		{
			title: "1337 Hackathon",
			event_desc: "A 48-hour challenge building web platform",
			cover_image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
			start_date: new Date("2026-09-15T10:00:00Z"),
			end_date: new Date("2026-09-18T10:00:00Z"),
			event_location: "1337 Khouribga - Lab Room",
			event_capacity: 50,
			remaining_tickets: 12,
			price: 0.0,
			is_published: true,
			event_status: "published" as const,
			rejection_reason: null,
			organizer_id: organizer.id,
			category_id: techCategory.id,
		},
		{
			title: "AI Agents & Deep Learning Workshop",
			event_desc: "Hands-on workshop building autonomous AI agents and neural networks.",
			cover_image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe",
			start_date: new Date("2026-10-15T14:00:00Z"),
			end_date: new Date("2026-10-15T18:00:00Z"),
			event_location: "1337 Khouribga - Cluster 1",
			event_capacity: 40,
			remaining_tickets: 40,
			price: 0.0,
			is_published: false,
			event_status: "draft" as const,
			rejection_reason: null,
			organizer_id: organizer.id,
			category_id: techCategory.id,
		},
		{
			title: "Cybersecurity & Ethical Hacking Bootcamp",
			event_desc:
				"Intensive 3-day bootcamp covering penetration testing and network defense.",
			cover_image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5",
			start_date: new Date("2026-11-01T09:00:00Z"),
			end_date: new Date("2026-11-03T17:00:00Z"),
			event_location: "1337 Khouribga - Auditorium",
			event_capacity: 60,
			remaining_tickets: 60,
			price: 15.0,
			is_published: false,
			event_status: "pending" as const,
			rejection_reason: null,
			organizer_id: organizer.id,
			category_id: techCategory.id,
		},
		{
			title: "Cloud Architecture with Kubernetes",
			event_desc:
				"Master container orchestration, microservices deployment, and DevOps pipelines.",
			cover_image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
			start_date: new Date("2026-11-15T10:00:00Z"),
			end_date: new Date("2026-11-16T16:00:00Z"),
			event_location: "1337 Khouribga - Meeting Hall B",
			event_capacity: 80,
			remaining_tickets: 80,
			price: 25.0,
			is_published: false,
			event_status: "approved" as const,
			rejection_reason: null,
			organizer_id: organizer.id,
			category_id: techCategory.id,
		},
		{
			title: "Midnight Retro Gaming Jam",
			event_desc: "All-night retro speedrunning and pixel art game development.",
			cover_image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f",
			start_date: new Date("2026-12-05T20:00:00Z"),
			end_date: new Date("2026-12-06T06:00:00Z"),
			event_location: "Student Lounge Area",
			event_capacity: 35,
			remaining_tickets: 35,
			price: 5.0,
			is_published: false,
			event_status: "rejected" as const,
			rejection_reason:
				"Please clarify emergency contact details and provide the overnight security plan.",
			organizer_id: organizer.id,
			category_id: gamingCategory.id,
		},
		{
			title: "Crypto & High-Frequency Trading Seminar",
			event_desc: "Algorithmic trading strategies and decentralized finance protocols.",
			cover_image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247",
			start_date: new Date("2026-12-12T10:00:00Z"),
			end_date: new Date("2026-12-12T15:00:00Z"),
			event_location: "Virtual / Online Stage",
			event_capacity: 100,
			remaining_tickets: 45,
			price: 50.0,
			is_published: false,
			event_status: "suspended" as const,
			rejection_reason: "Suspended pending verification of financial compliance guidelines.",
			organizer_id: organizer.id,
			category_id: techCategory.id,
		},
		{
			title: "Web3 & Solidity Devcon 2026",
			event_desc:
				"Annual developer conference exploring smart contracts and decentralized applications.",
			cover_image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b",
			start_date: new Date("2026-01-10T09:00:00Z"),
			end_date: new Date("2026-01-11T18:00:00Z"),
			event_location: "1337 Khouribga - Main Campus",
			event_capacity: 150,
			remaining_tickets: 0,
			price: 0.0,
			is_published: true,
			event_status: "completed" as const,
			rejection_reason: null,
			organizer_id: organizer.id,
			category_id: techCategory.id,
		},
		{
			title: "Ping Pong Championship 2026",
			event_desc:
				"Annual single-elimination table tennis tournament with prizes for top 3 finalists.",
			cover_image: "https://images.unsplash.com/photo-1534158914592-062992fbe900",
			start_date: new Date("2026-12-20T18:00:00Z"),
			end_date: new Date("2026-12-23T18:00:00Z"),
			event_location: "1337 Khouribga - Sports Area in Dorms",
			event_capacity: 32,
			remaining_tickets: 32,
			price: 5.0,
			is_published: true,
			event_status: "published" as const,
			rejection_reason: null,
			organizer_id: organizer2.id,
			category_id: gamingCategory.id,
		},
		{
			title: "Open Source Day 2026",
			event_desc:
				"A community day celebrating open source contributions, with live demos and mentoring sessions.",
			cover_image: "https://images.unsplash.com/photo-1556761175-4b46a572b786",
			start_date: new Date("2026-12-01T09:00:00Z"),
			end_date: new Date("2026-12-06T09:00:00Z"),
			event_location: "1337 Khouribga - Main Hall",
			event_capacity: 100,
			remaining_tickets: 100,
			price: 0.0,
			is_published: true,
			event_status: "published" as const,
			rejection_reason: null,
			organizer_id: organizer2.id,
			category_id: techCategory.id,
		},
	];

	for (const event of events) {
		const existing = await prisma.events.findFirst({
			where: { title: event.title },
		});
		if (!existing) {
			await prisma.events.create({ data: event });
		} else {
			await prisma.events.update({
				where: { id: existing.id },
				data: event,
			});
		}
	}
	console.log(`Seeded ${events.length} events`);

	console.log("Seeding completed successfully!");
}

try {
	await main();
} catch (err) {
	console.error("Seeding error:", err);
	process.exit(1);
} finally {
	await prisma.$disconnect();
}
