import Field from "@/components/ui/Form/Field";
import Input from "@/components/ui/Form/Input";
import Textarea from "@/components/ui/Form/Textarea";
import Button from "@/components/ui/Button/Button";
import { LuSearch } from "react-icons/lu";

const Home = () => {
	return (
		<div>
			<form>
				<Field label="Default">
					<Input placeholder="Enter your name" />
				</Field>

				<Field label="Error" error="This field is required">
					<Input placeholder="Enter your email" />
				</Field>

				<Field label="Disabled">
					<Input placeholder="Not editable" disabled />
				</Field>

				<Field label="Message" hint="Write a short message">
					<Textarea placeholder="Your message..." />
				</Field>

				<Field label="Message error" error="Message is too short">
					<Textarea placeholder="Your message..." />
				</Field>

				<Field label="Disabled message">
					<Textarea placeholder="Not editable" disabled />
				</Field>

				<Button type="submit">Submit</Button>
			</form>
		</div>
	);
};

export default Home;
