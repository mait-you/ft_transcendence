import { type ReactNode } from "react";
import { Avatar, Breadcrumbs, Button, Chip } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/logo.svg";
import { useTranslation } from "react-i18next";

interface AuthLayoutProps {
	children: ReactNode;
	currentPage: string;
}

export const AuthLayout = ({ children, currentPage }: AuthLayoutProps) => {
	const { t } = useTranslation();
	const navigate = useNavigate();

	return (
		<div className="flex flex-1">
			<div
				data-theme="dark"
				className="bg-linear-to-br from-primary-secondary to-surface-sunken hidden lg:flex md:w-[45%] py-12 px-10 flex-col justify-between relative overflow-hidden border-r border-default/40 before:absolute before:-top-32 before:-right-50 before:w-130 before:h-130 before:bg-primary before:rounded-full before:opacity-35 before:pointer-events-none after:absolute after:-bottom-60 after:-left-50 after:w-130 after:h-130 after:bg-highlight after:rounded-full after:opacity-25 after:pointer-events-none"
			>
				<div className="relative z-10">
					<Button
						variant="ghost"
						onClick={() => navigate(ROUTES.HOME)}
						className="p-0 h-auto hover:bg-transparent -ml-1 inline-flex"
					>
						<span className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-on-bold">
							<img src={logo} alt="" className="size-8" />
							{t("AuthLayout.brandName")}
						</span>
					</Button>
				</div>

				<div className="my-auto py-8 relative z-10">
					<Chip
						color="default"
						variant="secondary"
						size="sm"
						className="uppercase tracking-wider font-semibold text-xs mb-5 bg-surface-hovered/40 text-default border-thin border-default"
					>
						{t("AuthLayout.badge")}
					</Chip>
					<h1 className="font-display text-3xl font-bold tracking-tight text-on-bold md:text-4xl lg:text-5xl xl:text-6xl leading-[1.15]">
						{t("AuthLayout.titlePart1")} <br /> {t("AuthLayout.titlePart2")}
					</h1>
					<p className="text-md text-secondary mt-4 max-w-compact leading-relaxed">
						{t("AuthLayout.description")}
					</p>
				</div>

				<div className="backdrop-blur-md bg-surface-raised/60 border-thin border-default rounded-xl p-4 flex items-center gap-3.5 mt-auto shadow-raised max-w-max relative z-10">
					<Avatar
						name={t("AuthLayout.testimonialAuthor")}
						size="md"
						className="border-thin border-default"
					/>
					<div className="flex flex-col min-w-0">
						<p className="text-md text-default italic">
							{t("AuthLayout.testimonialQuote")}
						</p>
						<span className="text-sm text-secondary font-medium mt-1">
							{t("AuthLayout.testimonialAuthor")} · {t("AuthLayout.testimonialRole")}
						</span>
					</div>
				</div>
			</div>
			<div className="w-full h-screen lg:w-[55%] bg-surface-raised px-6 py-8 md:px-12 md:py-10 flex flex-col min-h-full z-10">
				<div>
					<Breadcrumbs
						items={[
							{
								id: "home",
								label: t("AuthLayout.brandName"),
								onClick: () => navigate(ROUTES.HOME),
							},
							{
								id: "current",
								label: currentPage,
							},
						]}
					/>
				</div>
				<div className="max-w-compact w-full mx-auto my-auto py-8">{children}</div>
			</div>
		</div>
	);
};
