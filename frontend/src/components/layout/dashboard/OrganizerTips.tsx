import { Accordion, Card } from "@heroui/react";
import { LuImage, LuBadgeCheck, LuDollarSign, LuFileText, LuMapPin } from "react-icons/lu";

const tips = [
	{
		id: "image",
		icon: LuImage,
		title: "Use a high-quality cover",
		body: "Pick a horizontal (16:9) image of at least 1280×720 px. Clear, vibrant photos convert significantly better than blurry or text-heavy banners.",
	},
	{
		id: "title",
		icon: LuFileText,
		title: "Write a compelling title",
		body: "Keep it under 60 characters. Lead with the most exciting word — the event name, artist, or theme — so it stands out in search results and listings.",
	},
	{
		id: "description",
		icon: LuBadgeCheck,
		title: "Describe what attendees gain",
		body: "Answer the 5 Ws: who, what, when, where, why. Bullet key highlights first, then add context. Avoid walls of text — most readers scan.",
	},
	{
		id: "location",
		icon: LuMapPin,
		title: "Be specific about the venue",
		body: 'Include the full address or a recognizable landmark. For online events, write "Online" and add the platform (Zoom, Google Meet…) in the description.',
	},
	{
		id: "pricing",
		icon: LuDollarSign,
		title: "Price your tickets fairly",
		body: "Free events attract wider audiences but may see higher no-show rates. If charging, justify the value clearly in your description to reduce cart abandonment.",
	},
];

export const OrganizerTips = () => {
	return (
		<Card className="border-thin border-default bg-surface-raised rounded-xl shadow-raised">
			<Card.Header className="px-6 pt-5 pb-3">
				<div>
					<Card.Title className="text-sm font-semibold text-default uppercase tracking-wider">
						Organizer Tips
					</Card.Title>
					<Card.Description className="text-xs text-secondary mt-0.5">
						Best practices for a great event listing
					</Card.Description>
				</div>
			</Card.Header>

			<div className="px-6 pb-5">
				<Accordion allowsMultipleExpanded>
					{tips.map(({ id, icon: Icon, title, body }) => (
						<Accordion.Item key={id} id={id}>
							<Accordion.Heading>
								<Accordion.Trigger className="flex w-full items-center justify-between gap-3 rounded-sm py-3 text-left text-sm font-medium text-default transition-colors hover:text-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
									<span className="flex items-center gap-2.5">
										<Icon
											className="size-4 shrink-0 text-primary"
											aria-hidden="true"
										/>
										{title}
									</span>
									<Accordion.Indicator className="size-4 shrink-0 text-secondary transition-transform duration-200 group-data-expanded:rotate-180" />
								</Accordion.Trigger>
							</Accordion.Heading>
							<Accordion.Panel>
								<Accordion.Body className="pb-4 text-xs text-secondary leading-relaxed">
									{body}
								</Accordion.Body>
							</Accordion.Panel>
						</Accordion.Item>
					))}
				</Accordion>
			</div>
		</Card>
	);
};

export default OrganizerTips;
