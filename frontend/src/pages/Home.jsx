import events from "@/data/events";
import EventCard from "@/components/events/EventCard";
import Modal from "@/components/ui/Modal/Modal";
import Button from "@/components/ui/Button/Button";
import { useState } from "react";
import { LuX } from "react-icons/lu";


const Home = () => {
	const [open, setOpen] = useState(false);

	return (
		<div>
			<div className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<span className="rounded-full bg-bg-primary-subdued px-3 py-1 text-xs font-medium text-text-primary">
					Home
				</span>

				<h1 className="font-display text-3xl font-bold tracking-tight text-text-default md:text-5xl lg:text-6xl">
					Welcome back
				</h1>

				<p className="max-w-md text-sm text-text-secondary md:text-base lg:text-lg">
					Search for what you need, or start exploring the platform.
				</p>
				<section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 p-4">
					{events.slice(0, 6).map((event) => (
						<EventCard key={event.id} event={event} />
					))}
				</section>

				<Button onClick={() => setOpen(true)}>Open modal</Button>

				<Modal
					open={open}
					onClose={() => setOpen(false)}
					header={
						<div className="flex items-center justify-between">
							<h2>Delete event</h2>

							<Button onClick={() => setOpen(false)} variant="secondary" size="sm">
								<LuX size={20} />
							</Button>
						</div>
					}
					footer={
						<div className="flex justify-end gap-2">
							<Button variant="secondary">Cancel</Button>
							<Button variant="danger">Delete</Button>
						</div>
					}
				>
					<p>Are you sure you want to delete this event?</p>
				</Modal>
			</div>
		</div>
	);
};

export default Home;
