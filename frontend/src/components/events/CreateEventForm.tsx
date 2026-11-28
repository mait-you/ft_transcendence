import { useEffect, useState } from "react";
import {
	Description,
	FieldError,
	Form,
	Input,
	Label,
	ListBox,
	Select,
	Switch,
	TextArea,
	TextField,
	toast,
} from "@heroui/react";
import axios from "axios";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { LuImage } from "react-icons/lu";

import { Alert, Button } from "@/components/ui";
import { ROUTES } from "@/constants";
import { fetchCategories } from "@/services/categoryService";
import { createEvent, submitEvent } from "@/services/eventService";
import { createEventSchema } from "@/validations/eventValidation";
import type { Category } from "@/types";

type FieldErrors = {
	title?: string;
	categoryId?: string;
	eventDesc?: string;
	startDate?: string;
	endDate?: string;
	eventLocation?: string;
	price?: string;
	eventCapacity?: string;
	coverImage?: string;
};

export const CreateEventForm = () => {
	const navigate = useNavigate();

	// Form fields
	const [title, setTitle] = useState("");
	const [categoryId, setCategoryId] = useState("");
	const [eventDesc, setEventDesc] = useState("");
	const [startDate, setStartDate] = useState("");
	const [endDate, setEndDate] = useState("");
	const [eventLocation, setEventLocation] = useState("");
	const [isFree, setIsFree] = useState(true);
	const [price, setPrice] = useState<number>(0);
	const [eventCapacity, setEventCapacity] = useState("");
	const [coverImage, setCoverImage] = useState("");
	const [imageError, setImageError] = useState(false);

	// Status & data
	const [categories, setCategories] = useState<Category[]>([]);
	const [loadingCategories, setLoadingCategories] = useState(true);
	const [submittingAction, setSubmittingAction] = useState<"draft" | "review" | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

	// Minimum allowed date/time (current moment)
	const minDateTime = new Date().toISOString().slice(0, 16);

	// Fetch categories on mount
	useEffect(() => {
		const loadCategories = async () => {
			try {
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

	// Clear individual error as user types
	const clearError = (field: keyof FieldErrors) => {
		if (fieldErrors[field]) {
			setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
		}
	};

	// Save as Draft or Submit for Review
	const handleSave = async (submitForReview: boolean) => {
		setError(null);

		const validationRes = createEventSchema.safeParse({
			title,
			categoryId,
			eventDesc: eventDesc || undefined,
			coverImage: coverImage || undefined,
			startDate: startDate ? new Date(startDate).toISOString() : "",
			endDate: endDate ? new Date(endDate).toISOString() : "",
			eventLocation,
			eventCapacity: eventCapacity ? Number(eventCapacity) : undefined,
			price: isFree ? 0 : price,
		});

		if (!validationRes.success) {
			const { formErrors, fieldErrors: fErrors } = z.flattenError(validationRes.error);
			setFieldErrors({
				title: fErrors.title?.[0],
				categoryId: fErrors.categoryId?.[0],
				eventDesc: fErrors.eventDesc?.[0],
				startDate: fErrors.startDate?.[0],
				endDate: fErrors.endDate?.[0],
				eventLocation: fErrors.eventLocation?.[0],
				price: fErrors.price?.[0],
				eventCapacity: fErrors.eventCapacity?.[0],
				coverImage: fErrors.coverImage?.[0],
			});

			if (formErrors && formErrors.length > 0) {
				setError(formErrors[0]);
			}
			return;
		}

		setSubmittingAction(submitForReview ? "review" : "draft");

		try {
			const payload = {
				title: validationRes.data.title,
				eventDesc: validationRes.data.eventDesc || null,
				coverImage: validationRes.data.coverImage || null,
				startDate: new Date(validationRes.data.startDate).toISOString(),
				endDate: new Date(validationRes.data.endDate).toISOString(),
				eventLocation: validationRes.data.eventLocation,
				eventCapacity:
					typeof validationRes.data.eventCapacity === "number"
						? validationRes.data.eventCapacity
						: null,
				price: isFree ? 0 : Number(validationRes.data.price),
				categoryId: validationRes.data.categoryId || null,
			};

			const newEvent = await createEvent(payload);

			if (submitForReview) {
				await submitEvent(newEvent.id);
				toast.success("Event submitted for review successfully!");
			} else {
				toast.success("Event saved as draft successfully!");
			}

			navigate(ROUTES.DASHBOARD_MY_EVENTS);
		} catch (err) {
			if (axios.isAxiosError(err)) {
				const serverMessage = err.response?.data?.message;
				const serverErrors = err.response?.data?.errors;
				if (serverErrors && typeof serverErrors === "object") {
					setFieldErrors(serverErrors);
				}
				setError(serverMessage || "Failed to create event. Please try again.");
			} else {
				setError("An unexpected error occurred. Please try again.");
			}
		} finally {
			setSubmittingAction(null);
		}
	};

	return (
		<Form
			validationBehavior="aria"
			onSubmit={(e) => {
				e.preventDefault();
				handleSave(true);
			}}
			className="space-y-6"
		>
			{/* Error Alert */}
			{error && <Alert variant="danger">{error}</Alert>}

			{/* ================= CARD 1: GENERAL DETAILS ================= */}
			<div className="bg-surface border border-default rounded-xl p-6 shadow-sm space-y-4">
				<div>
					<h2 className="text-lg font-bold text-default">General Details</h2>
					<p className="text-sm text-secondary">
						Title, category, and event description.
					</p>
				</div>

				{/* Title */}
				<TextField isRequired isInvalid={!!fieldErrors.title}>
					<Label className="text-sm font-medium text-default">Event Title</Label>
					<Input
						name="title"
						placeholder="e.g. Summer Music Festival 2026"
						value={title}
						onChange={(e) => {
							setTitle(e.target.value);
							clearError("title");
						}}
						className="h-11 text-sm border border-default"
					/>
					<FieldError>{fieldErrors.title}</FieldError>
				</TextField>

				{/* Category */}
				<Select
					name="categoryId"
					isRequired
					isInvalid={!!fieldErrors.categoryId}
					isDisabled={loadingCategories}
					value={categoryId || null}
					onChange={(val) => {
						setCategoryId(val ? String(val) : "");
						clearError("categoryId");
					}}
					placeholder={loadingCategories ? "Loading categories..." : "Select a category"}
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

				{/* Description */}
				<TextField isInvalid={!!fieldErrors.eventDesc}>
					<div className="flex items-center justify-between">
						<Label className="text-sm font-medium text-default">Description</Label>
						<span className="text-xs text-secondary">{eventDesc.length}/1000</span>
					</div>
					<TextArea
						name="eventDesc"
						placeholder="Tell attendees what this event is about..."
						value={eventDesc}
						onChange={(e) => {
							setEventDesc(e.target.value);
							clearError("eventDesc");
						}}
						rows={4}
						maxLength={1000}
						className="border border-default text-sm"
					/>
					<FieldError>{fieldErrors.eventDesc}</FieldError>
				</TextField>
			</div>

			{/* ================= CARD 2: DATE & LOCATION ================= */}
			<div className="bg-surface border border-default rounded-xl p-6 shadow-sm space-y-4">
				<div>
					<h2 className="text-lg font-bold text-default">Date & Location</h2>
					<p className="text-sm text-secondary">
						When and where will your event take place?
					</p>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					{/* Start Date */}
					<TextField isRequired isInvalid={!!fieldErrors.startDate}>
						<Label className="text-sm font-medium text-default">
							Start Date & Time
						</Label>
						<Input
							type="datetime-local"
							name="startDate"
							min={minDateTime}
							value={startDate}
							onChange={(e) => {
								setStartDate(e.target.value);
								clearError("startDate");
							}}
							className="h-11 text-sm border border-default"
						/>
						<FieldError>{fieldErrors.startDate}</FieldError>
					</TextField>

					{/* End Date */}
					<TextField isRequired isInvalid={!!fieldErrors.endDate}>
						<Label className="text-sm font-medium text-default">End Date & Time</Label>
						<Input
							type="datetime-local"
							name="endDate"
							min={startDate || minDateTime}
							value={endDate}
							onChange={(e) => {
								setEndDate(e.target.value);
								clearError("endDate");
							}}
							className="h-11 text-sm border border-default"
						/>
						<FieldError>{fieldErrors.endDate}</FieldError>
					</TextField>
				</div>

				{/* Location */}
				<TextField isRequired isInvalid={!!fieldErrors.eventLocation}>
					<Label className="text-sm font-medium text-default">Venue / Location</Label>
					<Input
						name="eventLocation"
						placeholder="e.g. Grand Theatre, Casablanca or Online (Zoom)"
						value={eventLocation}
						onChange={(e) => {
							setEventLocation(e.target.value);
							clearError("eventLocation");
						}}
						className="h-11 text-sm border border-default"
					/>
					<FieldError>{fieldErrors.eventLocation}</FieldError>
				</TextField>
			</div>

			{/* ================= CARD 3: TICKETS & CAPACITY ================= */}
			<div className="bg-surface border border-default rounded-xl p-6 shadow-sm space-y-4">
				<div>
					<h2 className="text-lg font-bold text-default">Tickets & Capacity</h2>
					<p className="text-sm text-secondary">
						Configure ticket pricing and optional attendance limits.
					</p>
				</div>

				{/* Free Switch */}
				<div className="space-y-1">
					<Switch
						isSelected={isFree}
						onChange={(checked) => {
							setIsFree(checked);
							if (checked) {
								setPrice(0);
								clearError("price");
							}
						}}
					>
						<Switch.Content>
							<Switch.Control>
								<Switch.Thumb />
							</Switch.Control>
							<Label className="text-sm font-medium text-default cursor-pointer">
								This is a free event
							</Label>
						</Switch.Content>
					</Switch>
					<p className="text-xs text-secondary">
						Toggle off if you wish to sell paid tickets for this event.
					</p>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					{/* Price */}
					<TextField isInvalid={!!fieldErrors.price} isDisabled={isFree}>
						<Label className="text-sm font-medium text-default">
							Ticket Price (MAD)
						</Label>
						<Input
							type="number"
							min="0"
							step="0.5"
							placeholder="0.00"
							value={isFree ? 0 : price}
							disabled={isFree}
							onChange={(e) => {
								setPrice(Number(e.target.value));
								clearError("price");
							}}
							className="h-11 text-sm border border-default disabled:opacity-50"
						/>
						<Description className="text-xs text-secondary">
							{isFree
								? "Disabled because event is free"
								: "Price per attendee ticket"}
						</Description>
						<FieldError>{fieldErrors.price}</FieldError>
					</TextField>

					{/* Capacity */}
					<TextField isInvalid={!!fieldErrors.eventCapacity}>
						<Label className="text-sm font-medium text-default">Maximum Capacity</Label>
						<Input
							type="number"
							min="1"
							placeholder="e.g. 250 (leave empty for unlimited)"
							value={eventCapacity}
							onChange={(e) => {
								setEventCapacity(e.target.value);
								clearError("eventCapacity");
							}}
							className="h-11 text-sm border border-default"
						/>
						<Description className="text-xs text-secondary">
							Optional attendance limit. Leave empty for unlimited.
						</Description>
						<FieldError>{fieldErrors.eventCapacity}</FieldError>
					</TextField>
				</div>
			</div>

			{/* ================= CARD 4: EVENT MEDIA ================= */}
			<div className="bg-surface border border-default rounded-xl p-6 shadow-sm space-y-4">
				<div>
					<h2 className="text-lg font-bold text-default">Event Media</h2>
					<p className="text-sm text-secondary">
						Add a cover image URL to make your event stand out.
					</p>
				</div>

				<TextField isInvalid={!!fieldErrors.coverImage}>
					<Label className="text-sm font-medium text-default">Cover Image URL</Label>
					<Input
						type="url"
						name="coverImage"
						placeholder="https://images.unsplash.com/photo-..."
						value={coverImage}
						onChange={(e) => {
							setCoverImage(e.target.value);
							setImageError(false);
							clearError("coverImage");
						}}
						className="h-11 text-sm border border-default"
					/>
					<Description className="text-xs text-secondary">
						Provide a direct public image link (PNG, JPG, or WebP).
					</Description>
					<FieldError>{fieldErrors.coverImage}</FieldError>
				</TextField>

				{/* Image Preview / Placeholder */}
				{coverImage && !imageError ? (
					<div className="relative aspect-video w-full max-w-md overflow-hidden rounded-xl border border-default bg-surface-sunken">
						<img
							src={coverImage}
							alt="Event cover preview"
							className="h-full w-full object-cover"
							onError={() => setImageError(true)}
						/>
						<button
							type="button"
							onClick={() => {
								setCoverImage("");
								setImageError(false);
							}}
							className="absolute top-2 right-2 px-2.5 py-1 text-xs font-medium rounded-lg bg-surface/90 hover:bg-surface text-default border border-default backdrop-blur-sm shadow-sm transition-all"
						>
							Clear
						</button>
					</div>
				) : (
					<div className="flex aspect-video w-full max-w-md flex-col items-center justify-center rounded-xl border border-dashed border-default bg-surface-sunken text-secondary gap-2">
						<LuImage className="size-8 text-tertiary" />
						<span className="text-xs text-tertiary">
							{imageError
								? "Could not load image from this URL"
								: "Cover preview will appear here"}
						</span>
					</div>
				)}
			</div>

			{/* ================= ACTION BUTTONS ================= */}
			<div className="flex items-center justify-end gap-3 pt-4 border-t border-default">
				<Button
					type="button"
					variant="ghost"
					isDisabled={submittingAction !== null}
					onClick={() => navigate(ROUTES.DASHBOARD_MY_EVENTS)}
				>
					Cancel
				</Button>

				<Button
					type="button"
					variant="outline"
					size="md"
					isPending={submittingAction === "draft"}
					isDisabled={submittingAction !== null}
					onClick={() => handleSave(false)}
				>
					Save as Draft
				</Button>

				<Button
					type="button"
					variant="primary"
					size="md"
					isPending={submittingAction === "review"}
					isDisabled={submittingAction !== null}
					onClick={() => handleSave(true)}
				>
					Submit for Review
				</Button>
			</div>
		</Form>
	);
};

export default CreateEventForm;
