import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Tabs } from "@/components/ui";
import { LuSun, LuMoon, LuMonitor } from "react-icons/lu";

export function Home() {
	const { t } = useTranslation();
	const [selected, setSelected] = useState("light");

	const items = [
		{ id: "overview", label: t("common.overview") },
		{ id: "analytics", label: t("common.analytics") },
		{ id: "settings", label: t("common.settings") },
	];

	return (
		<main className="mx-auto max-w-5xl space-y-10 p-8">
			<h1 className="text-2xl font-bold">{t("home.tabsDemo.title")}</h1>

			<Tabs variant="primary" defaultSelectedKey="overview" items={items} />

			{/* 1. Variants */}
			<section className="space-y-4">
				<h2>{t("home.tabsDemo.variants")}</h2>

				{(["primary", "secondary", "tertiary", "ghost"] as const).map((variant) => (
					<div key={variant} className="space-y-2">
						<p>{variant}</p>
						<Tabs variant={variant} defaultSelectedKey="overview" items={items} />
					</div>
				))}
			</section>

			{/* 2. Sizes */}
			<section className="space-y-4">
				<h2>{t("home.tabsDemo.sizes")}</h2>

				{(["sm", "md", "lg"] as const).map((size) => (
					<div key={size} className="space-y-2">
						<p>{size}</p>
						<Tabs size={size} defaultSelectedKey="overview" items={items} />
					</div>
				))}
			</section>

			{/* 3. Radius */}
			<section className="space-y-4">
				<h2>{t("home.tabsDemo.radius")}</h2>

				{(["sm", "md", "lg", "full"] as const).map((radius) => (
					<div key={radius} className="space-y-2">
						<p>{radius}</p>
						<Tabs radius={radius} defaultSelectedKey="overview" items={items} />
					</div>
				))}
			</section>

			{/* 4. Orientation */}
			<section className="space-y-4">
				<h2>{t("home.tabsDemo.orientation")}</h2>

				<Tabs orientation="vertical" defaultSelectedKey="overview" items={items} />
			</section>

			{/* 5. Controlled */}
			<section className="space-y-4">
				<h2>{t("home.tabsDemo.controlled")}</h2>

				<p>{t("home.tabsDemo.selectedTheme", { theme: selected })}</p>

				<Tabs
					size="sm"
					radius="full"
					selectedKey={selected}
					onSelectionChange={(key) => setSelected(String(key))}
					items={[
						{
							id: "light",
							label: <LuSun />,
							ariaLabel: t("home.tabsDemo.lightTheme"),
						},
						{
							id: "dark",
							label: <LuMoon />,
							ariaLabel: t("home.tabsDemo.darkTheme"),
						},
						{
							id: "system",
							label: <LuMonitor />,
							ariaLabel: t("home.tabsDemo.systemTheme"),
						},
					]}
				/>
			</section>

			{/* 6. Disabled */}
			<section className="space-y-4">
				<h2>{t("home.tabsDemo.disabled")}</h2>

				<Tabs
					defaultSelectedKey="overview"
					items={[
						{ id: "overview", label: t("common.overview") },
						{ id: "analytics", label: t("common.analytics"), isDisabled: true },
						{ id: "settings", label: t("common.settings") },
					]}
				/>
			</section>

			{/* 7. Separators */}
			<section className="space-y-4">
				<h2>{t("home.tabsDemo.separators")}</h2>

				<Tabs showSeparator defaultSelectedKey="overview" items={items} />
			</section>

			{/* 8. Full Width */}
			<section className="space-y-4">
				<h2>{t("home.tabsDemo.fullWidth")}</h2>

				<Tabs defaultSelectedKey="overview" items={items} />
			</section>

			{/* 9. Language Switcher */}
			<section className="space-y-4">
				<h2>{t("home.tabsDemo.languageSwitcher")}</h2>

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
