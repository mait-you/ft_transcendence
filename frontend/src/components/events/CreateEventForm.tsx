import { useEffect, useState } from "react";
import {
	Card,
	FieldError,
	Form,
	Input,
	Label,
	ListBox,
	Select,
	TextArea,
	TextField,
} from "@heroui/react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Alert, Button } from "../ui";
import { ROUTES } from "@/constants";
import { fetchCategories } from "@/services/categoryService";
import type { Category } from "@/types";

type FieldErrors = {
	title?: string;
	categoryId?: string;
	eventDesc?: string;
};

interface CreateEventFormProps {
	className?: string;
}

export const CreateEventForm = ({ className = "" }: CreateEventFormProps) => {
	const navigate = useNavigate();

	const [title, setTitle] = useState("");
	const [categoryId, setCategoryId] = useState("");
	const [eventDesc, setEventDesc] = useState("");

	const [categories, setCategories] = useState<Category[]>([]);
	const [loadingCategories, setLoadingCategories] = useState(true);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [fieldErrors, setfieldErrors] = useState<FieldErrors>({});

	useEffect(() => {
		const loadCategories = async () => {
			try {
				// setLoading(true);  this just to pass eslint erro i will delet it later
				setLoading(true);
				const data = await fetchCategories();
				setCategories(data);
			} catch (err) {
				if (axios.isAxiosError(err)) {
					setError(err.response?.data?.message || "Failed to load categories");
				} else {
					setError("Failed to load categories");
				}
			} finally {
				setLoadingCategories(false);
			}
		};

		loadCategories();
	}, []);

	const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
		e.preventDefault();
		setfieldErrors({});
		console.log({ title, categoryId, eventDesc });
	};

	return (
		<Form onSubmit={handleSubmit} className={className}>
			{error && (
				<Alert variant="danger" className="mb-4">
					{error}
				</Alert>
			)}

			{/* Card 1: General Details */}
			<Card className="border border-default bg-surface p-6 rounded-xl shadow-sm space-y-5">
				<Card.Header>
					<Card.Title className="text-lg font-bold text-default">
						General Details
					</Card.Title>
					<Card.Description className="text-sm text-secondary">
						Title, category, and event description.
					</Card.Description>
				</Card.Header>

				<div className="space-y-4">
					<TextField isRequired isInvalid={!!fieldErrors.title}>
						<Label className="text-sm font-medium text-default">Event Title</Label>
						<Input
							name="title"
							placeholder="e.g. Summer Music Festival 2026"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							className="h-11 text-sm border border-default"
						/>
						<FieldError>{fieldErrors.title}</FieldError>
					</TextField>

					<Select
						name="categoryId"
						isRequired
						isInvalid={!!fieldErrors.categoryId}
						isDisabled={loadingCategories}
						value={categoryId || null}
						onChange={(val) => setCategoryId(val ? String(val) : "")}
						placeholder={
							loadingCategories ? "Loading categories..." : "Select a category"
						}
						className="w-full"
					>
						<Label className="text-sm font-medium text-default">Category</Label>
						<Select.Trigger className="h-11 border border-default text-sm">
							<Select.Value />
							<Select.Indicator />
						</Select.Trigger>
						<FieldError>{fieldErrors.categoryId}</FieldError>
						<Select.Popover className="border border-default bg-surface shadow-raised rounded-xl p-1">
							<ListBox>
								{categories.map((cat) => (
									<ListBox.Item
										key={cat.id}
										id={cat.id}
										textValue={cat.categorie_name}
									>
										{cat.categorie_name}
										<ListBox.ItemIndicator />
									</ListBox.Item>
								))}
							</ListBox>
						</Select.Popover>
					</Select>

					<TextField isInvalid={!!fieldErrors.eventDesc}>
						<div className="flex items-center justify-between">
							<Label className="text-sm font-medium text-default">Description</Label>
							<span className="text-xs text-secondary">{eventDesc.length}/1000</span>
						</div>
						<TextArea
							name="eventDesc"
							placeholder="Tell attendees what your event is about..."
							rows={4}
							value={eventDesc}
							onChange={(e) => {
								if (e.target.value.length <= 1000) {
									setEventDesc(e.target.value);
								}
							}}
							className="text-sm border border-default"
						/>
						<FieldError>{fieldErrors.eventDesc}</FieldError>
					</TextField>
				</div>
			</Card>

			<div className="flex justify-between items-center mt-8 w-full">
				<Button
					variant="outline"
					type="button"
					size="lg"
					isPending={loading}
					onClick={() => navigate(ROUTES.DASHBOARD_MY_EVENTS)}
				>
					Cancel
				</Button>
				<div className="flex gap-3">
					<Button variant="secondary" type="button" size="lg" isPending={loading}>
						Save as Draft
					</Button>
					<Button variant="primary" type="submit" size="lg" isPending={loading}>
						Submit Review
					</Button>
				</div>
			</div>
		</Form>
	);
};
