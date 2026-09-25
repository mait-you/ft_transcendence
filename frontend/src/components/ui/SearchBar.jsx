import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X, Eraser } from "lucide-react";

const Events = [
	{
		id: "summer-music-festival",
		title: "Summer Music Festival",
		date: "Jul 12, 2026",
	},
	{
		id: "tech-conference-2026",
		title: "Tech Conference 2026",
		date: "Sep 3, 2026",
	},
	{ id: "food-wine-expo", title: "Food & Wine Expo", date: "Oct 21, 2026" },
	{
		id: "startup-pitch-night",
		title: "Startup Pitch Night",
		date: "Nov 8, 2026",
	},
	{ id: "jazz-in-the-park", title: "Jazz in the Park", date: "Dec 2, 2026" },
	{
		id: "digital-art-exhibition",
		title: "Digital Art Exhibition",
		date: "Jan 15, 2027",
	},
	{
		id: "local-business-meetup",
		title: "Local Business Meetup",
		date: "Jan 22, 2027",
	},
	{ id: "indie-film-night", title: "Indie Film Night", date: "Jan 29, 2027" },
	{ id: "design-workshop", title: "Design Workshop", date: "Feb 5, 2027" },
	{ id: "coding-bootcamp", title: "Coding Bootcamp", date: "Feb 12, 2027" },
	{ id: "photography-walk", title: "Photography Walk", date: "Feb 19, 2027" },
	{
		id: "book-lovers-meetup",
		title: "Book Lovers Meetup",
		date: "Feb 26, 2027",
	},
	{
		id: "community-sports-day",
		title: "Community Sports Day",
		date: "Mar 5, 2027",
	},
	{
		id: "spring-food-market",
		title: "Spring Food Market",
		date: "Mar 12, 2027",
	},
	{
		id: "web-development-talk",
		title: "Web Development Talk",
		date: "Mar 19, 2027",
	},
	{
		id: "creative-writing-night",
		title: "Creative Writing Night",
		date: "Mar 26, 2027",
	},
	{
		id: "gaming-tournament",
		title: "Gaming Tournament",
		date: "Apr 2, 2027",
	},
	{
		id: "ai-technology-summit",
		title: "AI Technology Summit",
		date: "Apr 9, 2027",
	},
	{
		id: "street-food-festival",
		title: "Street Food Festival",
		date: "Apr 16, 2027",
	},
	{
		id: "open-source-meetup",
		title: "Open Source Meetup",
		date: "Apr 23, 2027",
	},
	{
		id: "spring-music-night",
		title: "Spring Music Night",
		date: "Apr 30, 2027",
	},
	{
		id: "entrepreneurship-forum",
		title: "Entrepreneurship Forum",
		date: "May 7, 2027",
	},
	{
		id: "mobile-app-workshop",
		title: "Mobile App Workshop",
		date: "May 14, 2027",
	},
	{
		id: "indie-game-showcase",
		title: "Indie Game Showcase",
		date: "May 21, 2027",
	},
	{
		id: "coffee-tasting-event",
		title: "Coffee Tasting Event",
		date: "May 28, 2027",
	},
	{ id: "summer-art-show", title: "Summer Art Show", date: "Jun 4, 2027" },
	{
		id: "frontend-developer-meetup",
		title: "Frontend Developer Meetup",
		date: "Jun 11, 2027",
	},
	{
		id: "tech-startup-demo-day",
		title: "Tech Startup Demo Day",
		date: "Jun 18, 2027",
	},
	{
		id: "outdoor-movie-night",
		title: "Outdoor Movie Night",
		date: "Jun 25, 2027",
	},
	{ id: "city-marathon", title: "City Marathon", date: "Jul 2, 2027" },
	{
		id: "summer-food-festival",
		title: "Summer Food Festival",
		date: "Jul 9, 2027",
	},
	{
		id: "react-community-day",
		title: "React Community Day",
		date: "Jul 16, 2027",
	},
	{
		id: "photography-exhibition",
		title: "Photography Exhibition",
		date: "Jul 23, 2027",
	},
	{
		id: "local-artisan-market",
		title: "Local Artisan Market",
		date: "Jul 30, 2027",
	},
	{
		id: "music-producers-meetup",
		title: "Music Producers Meetup",
		date: "Aug 6, 2027",
	},
	{
		id: "cloud-computing-workshop",
		title: "Cloud Computing Workshop",
		date: "Aug 13, 2027",
	},
	{
		id: "summer-dance-show",
		title: "Summer Dance Show",
		date: "Aug 20, 2027",
	},
	{
		id: "film-makers-meetup",
		title: "Film Makers Meetup",
		date: "Aug 27, 2027",
	},
	{
		id: "cybersecurity-conference",
		title: "Cybersecurity Conference",
		date: "Sep 3, 2027",
	},
	{
		id: "food-truck-festival",
		title: "Food Truck Festival",
		date: "Sep 10, 2027",
	},
	{
		id: "javascript-workshop",
		title: "JavaScript Workshop",
		date: "Sep 17, 2027",
	},
	{ id: "autumn-book-fair", title: "Autumn Book Fair", date: "Sep 24, 2027" },
	{
		id: "startup-networking-night",
		title: "Startup Networking Night",
		date: "Oct 1, 2027",
	},
	{
		id: "indie-music-festival",
		title: "Indie Music Festival",
		date: "Oct 8, 2027",
	},
	{
		id: "ux-design-conference",
		title: "UX Design Conference",
		date: "Oct 15, 2027",
	},
	{
		id: "international-food-day",
		title: "International Food Day",
		date: "Oct 22, 2027",
	},
	{
		id: "developer-community-night",
		title: "Developer Community Night",
		date: "Oct 29, 2027",
	},
	{
		id: "halloween-film-night",
		title: "Halloween Film Night",
		date: "Oct 31, 2027",
	},
	{
		id: "autumn-jazz-night",
		title: "Autumn Jazz Night",
		date: "Nov 5, 2027",
	},
	{ id: "technology-expo", title: "Technology Expo", date: "Nov 12, 2027" },
	{
		id: "startup-founders-meetup",
		title: "Startup Founders Meetup",
		date: "Nov 19, 2027",
	},
	{
		id: "winter-food-market",
		title: "Winter Food Market",
		date: "Nov 26, 2027",
	},
	{
		id: "indie-film-festival",
		title: "Indie Film Festival",
		date: "Dec 3, 2027",
	},
	{
		id: "winter-music-concert",
		title: "Winter Music Concert",
		date: "Dec 10, 2027",
	},
	{
		id: "christmas-art-market",
		title: "Christmas Art Market",
		date: "Dec 17, 2027",
	},
	{
		id: "new-year-community-party",
		title: "New Year Community Party",
		date: "Dec 31, 2027",
	},
	{
		id: "new-year-tech-meetup",
		title: "New Year Tech Meetup",
		date: "Jan 7, 2028",
	},
	{
		id: "creative-coding-night",
		title: "Creative Coding Night",
		date: "Jan 14, 2028",
	},
	{
		id: "digital-marketing-workshop",
		title: "Digital Marketing Workshop",
		date: "Jan 21, 2028",
	},
	{
		id: "product-design-meetup",
		title: "Product Design Meetup",
		date: "Jan 28, 2028",
	},
	{
		id: "mobile-development-day",
		title: "Mobile Development Day",
		date: "Feb 4, 2028",
	},
	{
		id: "winter-photography-walk",
		title: "Winter Photography Walk",
		date: "Feb 11, 2028",
	},
	{ id: "tech-career-fair", title: "Tech Career Fair", date: "Feb 18, 2028" },
	{
		id: "community-game-night",
		title: "Community Game Night",
		date: "Feb 25, 2028",
	},
	{
		id: "spring-design-show",
		title: "Spring Design Show",
		date: "Mar 3, 2028",
	},
	{
		id: "python-developer-meetup",
		title: "Python Developer Meetup",
		date: "Mar 10, 2028",
	},
	{ id: "spring-food-expo", title: "Spring Food Expo", date: "Mar 17, 2028" },
	{
		id: "web-security-workshop",
		title: "Web Security Workshop",
		date: "Mar 24, 2028",
	},
	{
		id: "spring-music-festival",
		title: "Spring Music Festival",
		date: "Mar 31, 2028",
	},
	{
		id: "startup-investor-night",
		title: "Startup Investor Night",
		date: "Apr 7, 2028",
	},
	{
		id: "open-source-conference",
		title: "Open Source Conference",
		date: "Apr 14, 2028",
	},
	{
		id: "digital-art-night",
		title: "Digital Art Night",
		date: "Apr 21, 2028",
	},
	{ id: "city-food-fair", title: "City Food Fair", date: "Apr 28, 2028" },
	{
		id: "react-developer-conference",
		title: "React Developer Conference",
		date: "May 5, 2028",
	},
	{ id: "summer-book-fair", title: "Summer Book Fair", date: "May 12, 2028" },
	{
		id: "local-music-night",
		title: "Local Music Night",
		date: "May 19, 2028",
	},
	{
		id: "creative-tech-expo",
		title: "Creative Tech Expo",
		date: "May 26, 2028",
	},
	{
		id: "startup-demo-night",
		title: "Startup Demo Night",
		date: "Jun 2, 2028",
	},
	{
		id: "summer-photography-show",
		title: "Summer Photography Show",
		date: "Jun 9, 2028",
	},
	{
		id: "frontend-workshop",
		title: "Frontend Workshop",
		date: "Jun 16, 2028",
	},
	{
		id: "music-and-food-night",
		title: "Music and Food Night",
		date: "Jun 23, 2028",
	},
	{
		id: "summer-gaming-tournament",
		title: "Summer Gaming Tournament",
		date: "Jun 30, 2028",
	},
	{
		id: "city-art-festival",
		title: "City Art Festival",
		date: "Jul 7, 2028",
	},
	{ id: "developer-summit", title: "Developer Summit", date: "Jul 14, 2028" },
	{
		id: "summer-dance-festival",
		title: "Summer Dance Festival",
		date: "Jul 21, 2028",
	},
	{
		id: "street-art-exhibition",
		title: "Street Art Exhibition",
		date: "Jul 28, 2028",
	},
	{
		id: "cloud-developer-day",
		title: "Cloud Developer Day",
		date: "Aug 4, 2028",
	},
	{
		id: "summer-film-festival",
		title: "Summer Film Festival",
		date: "Aug 11, 2028",
	},
	{
		id: "tech-innovation-day",
		title: "Tech Innovation Day",
		date: "Aug 18, 2028",
	},
	{
		id: "food-culture-festival",
		title: "Food Culture Festival",
		date: "Aug 25, 2028",
	},
	{
		id: "javascript-community-day",
		title: "JavaScript Community Day",
		date: "Sep 1, 2028",
	},
	{
		id: "autumn-design-conference",
		title: "Autumn Design Conference",
		date: "Sep 8, 2028",
	},
	{
		id: "business-networking-event",
		title: "Business Networking Event",
		date: "Sep 15, 2028",
	},
	{
		id: "creative-writing-workshop",
		title: "Creative Writing Workshop",
		date: "Sep 22, 2028",
	},
	{
		id: "autumn-music-festival",
		title: "Autumn Music Festival",
		date: "Sep 29, 2028",
	},
	{
		id: "technology-meetup",
		title: "Technology Meetup",
		date: "Oct 6, 2028",
	},
	{
		id: "food-and-wine-night",
		title: "Food and Wine Night",
		date: "Oct 13, 2028",
	},
	{
		id: "cybersecurity-workshop",
		title: "Cybersecurity Workshop",
		date: "Oct 20, 2028",
	},
	{
		id: "digital-creators-meetup",
		title: "Digital Creators Meetup",
		date: "Oct 27, 2028",
	},
	{
		id: "winter-tech-conference",
		title: "Winter Tech Conference",
		date: "Nov 3, 2028",
	},
	{
		id: "community-art-night",
		title: "Community Art Night",
		date: "Nov 10, 2028",
	},
	{
		id: "startup-innovation-expo",
		title: "Startup Innovation Expo",
		date: "Nov 17, 2028",
	},
	{
		id: "winter-jazz-festival",
		title: "Winter Jazz Festival",
		date: "Nov 24, 2028",
	},
	{
		id: "holiday-food-market",
		title: "Holiday Food Market",
		date: "Dec 1, 2028",
	},
	{
		id: "winter-art-exhibition",
		title: "Winter Art Exhibition",
		date: "Dec 8, 2028",
	},
	{
		id: "holiday-music-night",
		title: "Holiday Music Night",
		date: "Dec 15, 2028",
	},
	{
		id: "new-year-tech-expo",
		title: "New Year Tech Expo",
		date: "Dec 29, 2028",
	},
];

const searchEvents = (searchTxt) => {
	const normalized = searchTxt.trim().toLowerCase();

	if (!normalized) return [];

	return Events.filter((event) =>
		event.title.toLowerCase().includes(normalized),
	);
};

const SearchBar = ({ isOpen, onClose }) => {
	const [searchTxt, setSearchTxt] = useState("");
	const results = useMemo(() => searchEvents(searchTxt), [searchTxt]);

	useEffect(() => {
		if (!isOpen) {
			setSearchTxt("");
			return;
		}

		const handleKeyDown = (event) => {
			if (event.key === "Escape") onClose();
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isOpen, onClose]);

	return !isOpen ? null : (
		<div className="fixed w-full h-full z-40 flex items-start justify-center bg-surface-900/30 pt-20">
			<div className="w-1/2 rounded-xl bg-surface-0">
				<div className="flex items-center gap-3 border-surface-200 px-4 py-3">
					<Search size={18} className="text-surface-400" />

					<input
						type="text"
						value={searchTxt}
						onChange={(event) => setSearchTxt(event.target.value)}
						placeholder="Search events..."
						className="flex-1 bg-transparent outline-none"
					/>

					{searchTxt && (
						<button
							type="button"
							onClick={() => setSearchTxt("")}
							aria-label="Clear search"
							className="p-1 text-surface-400 hover:text-surface-600"
						>
							<Eraser size={16} />
						</button>
					)}

					<button
						type="button"
						onClick={onClose}
						aria-label="Close search"
					>
						<X size={18} />
					</button>
				</div>
				{results.length > 0 && (
					<div className="max-h-80 overflow-y-auto scrollbar-hidden p-2">
						{results.map((event, i) => (
							<Link
								key={event.id}
								to={`/events/${event.id}`}
								onClick={onClose}
								className={`block rounded-md px-4 py-2 transition-colors hover:bg-surface-100`}
							>
								<p className="font-medium text-surface-900">
									{event.title}
								</p>
								<p className="text-sm text-surface-500">
									{event.date}
								</p>
							</Link>
						))}
					</div>
				)}
				{searchTxt.trim() && results.length === 0 && (
					<div className="px-4 py-6 text-center">
						<p className="text-sm text-surface-500">
							No events found.
						</p>
					</div>
				)}
			</div>
		</div>
	);
};

export default SearchBar;
