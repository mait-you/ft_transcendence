import { Link } from "@/components/ui";

export const Home = () => {
	return (
		<div className="flex flex-col items-center justify-center gap-6 p-8">
			<Link href="/" variant="primary" showIcon>
				Primary Link
			</Link>

			<Link href="/" variant="secondary" showIcon>
				Secondary Link
			</Link>

			<Link href="/" variant="tertiary" showIcon>
				Tertiary Link
			</Link>

			<Link href="/" isDisabled showIcon>
				Disabled Link
			</Link>

			<Link href="https://heroui.com" target="_blank" rel="noopener noreferrer" showIcon>
				External Link
			</Link>
		</div>
	);
};

export default Home;
