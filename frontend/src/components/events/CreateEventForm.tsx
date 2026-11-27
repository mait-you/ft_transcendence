// import { useState } from "react";
import { Card, Form } from "@heroui/react";
// import { Button } from "../ui";

interface CreateEventFormProps {
	className: string;
}
export const CreateEventForm = ({ className = "" }: CreateEventFormProps) => {
	// const [loading, setLoading] = useState(false);
	const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
		e.preventDefault();
		console.log("test");
	};
	return (
		<Form onSubmit={handleSubmit} className={`${className}`}>
			<Card>
				<Card.Header>
					<Card.Title>General Details</Card.Title>
					<Card.Description>
						Visit the Acme Creator Hub to sign up today and start earning credits from
						your fans and followers.
					</Card.Description>
				</Card.Header>
			</Card>
			<div className="flex justify-between mt-8">
				{/* <Button variant="outline" type="submit" size="lg" isPending={loading}>
						{loading ? "Canceling" : "Cancel"}
					</Button> */}
				<div className="flex gap-3">
					{/* <Button variant="secondary" type="submit" size="lg" isPending={loading}>
						{loading ? "saving" : "Save as Draft"}
					</Button>
					<Button variant="primary" type="submit" size="lg" isPending={loading}>
						{loading ? "submitting" : "submit Review"}
					</Button> */}
				</div>
			</div>
		</Form>
	);
};
