import { useState } from "react";
import { LuSend } from "react-icons/lu";
import { useTranslation } from "react-i18next";

import { TextField, Input, TextArea, Label } from "@heroui/react";
import { Button, Alert } from "@/components/ui";

import type { ChangeEvent, SubmitEvent } from "react";

export const BecomeOrganizer = () => {
	const { t } = useTranslation();
	const [submitted, setSubmitted] = useState(false);
	const [formData, setFormData] = useState({
		organizationName: "",
		phone: "",
		reason: "",
		experience: "",
	});

	const benefits = [
		{
			title: t("becomeOrganizer.benefits.listHalls.title"),
			text: t("becomeOrganizer.benefits.listHalls.description"),
		},
		{
			title: t("becomeOrganizer.benefits.manageBookings.title"),
			text: t("becomeOrganizer.benefits.manageBookings.description"),
		},
		{
			title: t("becomeOrganizer.benefits.reachClients.title"),
			text: t("becomeOrganizer.benefits.reachClients.description"),
		},
	];

	const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value } = event.target;

		setFormData((previous) => ({
			...previous,
			[name]: value,
		}));
	};

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		// TODO: Submit organizer application form data to backend API
		setSubmitted(true);
	};

	return (
		<section className="flex flex-1 items-center justify-center bg-surface px-4 py-10 md:px-8 md:py-16 lg:py-24">
			<div className="mx-auto grid w-full max-w-5xl gap-10 lg:grid-cols-5 lg:gap-16">
				<div className="flex flex-col gap-8 lg:col-span-2 lg:pt-4">
					<div className="flex flex-col gap-3">
						<h1 className="font-display text-3xl font-bold tracking-tight text-default md:text-4xl">
							{t("becomeOrganizer.title")}
						</h1>

						<p className="max-w-sm text-sm text-secondary md:text-md">
							{t("becomeOrganizer.description")}
						</p>
					</div>

					<ul className="flex flex-col gap-5">
						{benefits.map((benefit) => (
							<li
								key={benefit.title}
								className="flex flex-col gap-1 border-s-thick border-primary ps-4"
							>
								<span className="font-display text-md font-semibold text-default">
									{benefit.title}
								</span>
								<span className="text-sm text-tertiary">{benefit.text}</span>
							</li>
						))}
					</ul>
				</div>

				<form
					onSubmit={handleSubmit}
					className="flex flex-col gap-5 rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised md:p-8 lg:col-span-3"
				>
					<div className="flex flex-col gap-1 border-b-thin border-secondary pb-5">
						<h2 className="font-display text-lg font-semibold text-default">
							{t("becomeOrganizer.form.title")}
						</h2>
					</div>

					{submitted && (
						<Alert
							variant="success"
							title={t("becomeOrganizer.form.success.title")}
							onClose={() => setSubmitted(false)}
						>
							{t("becomeOrganizer.form.success.message")}
						</Alert>
					)}

					<div className="grid gap-5 md:grid-cols-2">
						<TextField isRequired className="flex flex-col gap-1.5">
							<Label className="text-sm font-medium text-default">
								{t("becomeOrganizer.form.organizationName.label")}
							</Label>
							<Input
								name="organizationName"
								value={formData.organizationName}
								onChange={handleChange}
								placeholder={t("becomeOrganizer.form.organizationName.placeholder")}
								required
							/>
						</TextField>

						<TextField isRequired className="flex flex-col gap-1.5">
							<Label className="text-sm font-medium text-default">
								{t("becomeOrganizer.form.phone.label")}
							</Label>
							<Input
								name="phone"
								value={formData.phone}
								onChange={handleChange}
								placeholder={t("becomeOrganizer.form.phone.placeholder")}
								required
							/>
						</TextField>
					</div>

					<TextField isRequired className="flex flex-col gap-1.5">
						<Label className="text-sm font-medium text-default">
							{t("becomeOrganizer.form.reason.label")}
						</Label>
						<TextArea
							name="reason"
							value={formData.reason}
							onChange={handleChange}
							placeholder={t("becomeOrganizer.form.reason.placeholder")}
							required
						/>
					</TextField>

					<TextField className="flex flex-col gap-1.5">
						<Label className="text-sm font-medium text-default">
							{t("becomeOrganizer.form.experience.label")}
						</Label>
						<TextArea
							name="experience"
							value={formData.experience}
							onChange={handleChange}
							placeholder={t("becomeOrganizer.form.experience.placeholder")}
						/>
					</TextField>

					<div className="flex flex-col gap-3 border-t-thin border-secondary pt-5 sm:flex-row sm:items-center sm:justify-between">
						<p className="text-xs text-tertiary">
							{t("becomeOrganizer.form.privacyNote")}
						</p>

						<Button
							type="submit"
							className="w-full sm:w-auto flex items-center justify-center gap-2"
						>
							{t("common.submit")}
							<LuSend />
						</Button>
					</div>
				</form>
			</div>
		</section>
	);
};

export default BecomeOrganizer;
