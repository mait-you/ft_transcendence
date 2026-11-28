import { useEffect, useState } from "react";
import { Form, toast } from "@heroui/react";
import axios from "axios";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { Alert } from "../ui";
import { ROUTES } from "@/constants";
import { fetchCategories } from "@/services/categoryService";
import { createEvent, submitEvent } from "@/services/eventService";
import { createEventSchema } from "@/validations/eventValidation";
import type { Category } from "@/types";
import { GeneralDetailsCard } from "./form/GeneralDetailsCard";
import { DateLocationCard } from "./form/DateLocationCard";
import { TicketsCapacityCard } from "./form/TicketsCapacityCard";
import { EventMediaCard } from "./form/EventMediaCard";
import { FormActions } from "./form/FormActions";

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

interface CreateEventFormProps {
	className?: string;
}

export const CreateEventForm = ({ className = "" }: CreateEventFormProps) => {
	const navigate = useNavigate();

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

	const [categories, setCategories] = useState<Category[]>([]);
	const [loadingCategories, setLoadingCategories] = useState(true);
	const [submittingAction, setSubmittingAction] = useState<"draft" | "review" | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [fieldErrors, setfieldErrors] = useState<FieldErrors>({});

	const minDateTime = new Date().toISOString().slice(0, 16);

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

	const clearFieldError = (field: keyof FieldErrors) => {
		if (fieldErrors[field]) {
			setfieldErrors((prev) => ({ ...prev, [field]: undefined }));
		}
	};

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
			setfieldErrors({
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
					setfieldErrors(serverErrors);
				}
				setError(serverMessage || "Failed to create event. Please try again.");
			} else {
				setError("An unexpected error occurred. Please try again.");
			}
		} finally {
			setSubmittingAction(null);
		}
	};

	const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
		e.preventDefault();
		handleSave(true);
	};

	return (
		<Form
			validationBehavior="aria"
			onSubmit={handleSubmit}
			className={`space-y-6 ${className}`}
		>
			{error && <Alert variant="danger">{error}</Alert>}

			<GeneralDetailsCard
				title={title}
				setTitle={setTitle}
				categoryId={categoryId}
				setCategoryId={setCategoryId}
				categories={categories}
				loadingCategories={loadingCategories}
				eventDesc={eventDesc}
				setEventDesc={setEventDesc}
				errorTitle={fieldErrors.title}
				errorCategoryId={fieldErrors.categoryId}
				errorEventDesc={fieldErrors.eventDesc}
				onClearError={clearFieldError}
			/>

			<DateLocationCard
				startDate={startDate}
				setStartDate={setStartDate}
				endDate={endDate}
				setEndDate={setEndDate}
				eventLocation={eventLocation}
				setEventLocation={setEventLocation}
				minDateTime={minDateTime}
				errorStartDate={fieldErrors.startDate}
				errorEndDate={fieldErrors.endDate}
				errorEventLocation={fieldErrors.eventLocation}
				onClearError={clearFieldError}
			/>

			<TicketsCapacityCard
				isFree={isFree}
				setIsFree={setIsFree}
				price={price}
				setPrice={setPrice}
				eventCapacity={eventCapacity}
				setEventCapacity={setEventCapacity}
				errorPrice={fieldErrors.price}
				errorEventCapacity={fieldErrors.eventCapacity}
				onClearError={clearFieldError}
			/>

			<EventMediaCard
				coverImage={coverImage}
				setCoverImage={setCoverImage}
				error={fieldErrors.coverImage}
				onClearError={() => clearFieldError("coverImage")}
			/>

			<FormActions
				submittingAction={submittingAction}
				isDisabled={submittingAction !== null}
				onCancel={() => navigate(ROUTES.DASHBOARD_MY_EVENTS)}
				onSaveDraft={() => handleSave(false)}
			/>
		</Form>
	);
};
