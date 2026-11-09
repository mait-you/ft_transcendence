import { useState } from "react";
import { Tabs } from "@/components/ui";
import { LuSun, LuMoon, LuMonitor } from "react-icons/lu";

const items = [
	{ id: "overview", label: "Overview" },
	{ id: "analytics", label: "Analytics" },
	{ id: "settings", label: "Settings" },
];

export function Home() {
	const [selected, setSelected] = useState("light");

	return (
		<main className="mx-auto max-w-5xl space-y-10 p-8">
			<h1 className="text-2xl font-bold">Tabs Component Tests</h1>

			<Tabs variant="primary" defaultSelectedKey="overview" items={items} />

			{/* 1. Variants */}
			<section className="space-y-4">
				<h2>1. Variants</h2>

				{(["primary", "secondary", "tertiary", "ghost"] as const).map((variant) => (
					<div key={variant} className="space-y-2">
						<p>{variant}</p>
						<Tabs variant={variant} defaultSelectedKey="overview" items={items} />
					</div>
				))}
			</section>

			{/* 2. Sizes */}
			<section className="space-y-4">
				<h2>2. Sizes</h2>

				{(["sm", "md", "lg"] as const).map((size) => (
					<div key={size} className="space-y-2">
						<p>{size}</p>
						<Tabs size={size} defaultSelectedKey="overview" items={items} />
					</div>
				))}
			</section>

			{/* 3. Radius */}
			<section className="space-y-4">
				<h2>3. Radius</h2>

				{(["sm", "md", "lg", "full"] as const).map((radius) => (
					<div key={radius} className="space-y-2">
						<p>{radius}</p>
						<Tabs radius={radius} defaultSelectedKey="overview" items={items} />
					</div>
				))}
			</section>

			{/* 4. Orientation */}
			<section className="space-y-4">
				<h2>4. Vertical Orientation</h2>

				<Tabs orientation="vertical" defaultSelectedKey="overview" items={items} />
			</section>

			{/* 5. Controlled */}
			<section className="space-y-4">
				<h2>5. Controlled State (Theme Switcher)</h2>

				<p>Selected theme: {selected}</p>

				<Tabs
					size="sm"
					radius="full"
					selectedKey={selected}
					onSelectionChange={(key) => setSelected(String(key))}
					items={[
						{
							id: "light",
							label: <LuSun />,
							ariaLabel: "Light theme",
						},
						{
							id: "dark",
							label: <LuMoon />,
							ariaLabel: "Dark theme",
						},
						{
							id: "system",
							label: <LuMonitor />,
							ariaLabel: "System theme",
						},
					]}
				/>
			</section>

			{/* 6. Disabled */}
			<section className="space-y-4">
				<h2>6. Disabled Tab</h2>

				<Tabs
					defaultSelectedKey="overview"
					items={[
						{ id: "overview", label: "Overview" },
						{ id: "analytics", label: "Analytics", isDisabled: true },
						{ id: "settings", label: "Settings" },
					]}
				/>
			</section>

			{/* 7. Separators */}
			<section className="space-y-4">
				<h2>7. Separators</h2>

				<Tabs showSeparator defaultSelectedKey="overview" items={items} />
			</section>

			{/* 8. Full Width */}
			<section className="space-y-4">
				<h2>8. Full Width</h2>

				<Tabs fullWidth defaultSelectedKey="overview" items={items} />
			</section>

			{/* 9. Language Switcher */}
			<section className="space-y-4">
				<h2>9. Language Switcher</h2>

				<Tabs
					size="sm"
					radius="lg"
					defaultSelectedKey="en"
					items={[
						{ id: "en", label: "EN" },
						{ id: "fr", label: "FR" },
						{ id: "ar", label: "AR" },
					]}
				/>
			</section>
		</main>
	);
}
