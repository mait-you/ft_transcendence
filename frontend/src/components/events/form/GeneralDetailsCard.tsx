import {
	Card,
	FieldError,
	Input,
	Label,
	ListBox,
	Select,
	TextArea,
	TextField,
} from "@heroui/react";
import type { Category } from "@/types";

interface GeneralDetailsCardProps {
	title: string;
	setTitle: (val: string) => void;
	categoryId: string;
	setCategoryId: (val: string) => void;
	categories: Category[];
	loadingCategories: boolean;
	eventDesc: string;
	setEventDesc: (val: string) => void;
	errorTitle?: string;
	errorCategoryId?: string;
	errorEventDesc?: string;
	onClearError: (field: "title" | "categoryId" | "eventDesc") => void;
}

export const GeneralDetailsCard = ({
	title,
	setTitle,
	categoryId,
	setCategoryId,
	categories,
	loadingCategories,
	eventDesc,
	setEventDesc,
	errorTitle,
	errorCategoryId,
	errorEventDesc,
	onClearError,
}: GeneralDetailsCardProps) => {
	return (
		<Card className="border border-default bg-surface p-6 rounded-xl shadow-sm space-y-5">
			<Card.Header>
				<Card.Title className="text-lg font-bold text-default">General Details</Card.Title>
				<Card.Description className="text-sm text-secondary">
					Title, category, and event description.
				</Card.Description>
			</Card.Header>

			<div className="space-y-4">
				{/* Title */}
				<TextField isRequired isInvalid={!!errorTitle}>
					<Label className="text-sm font-medium text-default">Event Title</Label>
					<Input
						name="title"
						placeholder="e.g. Summer Music Festival 2026"
						value={title}
						onChange={(e) => {
							setTitle(e.target.value);
							if (errorTitle) {
								onClearError("title");
							}
						}}
						className="h-11 text-sm border border-default"
					/>
					<FieldError>{errorTitle}</FieldError>
				</TextField>

				{/* Category */}
				<Select
					name="categoryId"
					isRequired
					isInvalid={!!errorCategoryId}
					isDisabled={loadingCategories}
					value={categoryId || null}
					onChange={(val) => {
						setCategoryId(val ? String(val) : "");
						if (errorCategoryId) {
							onClearError("categoryId");
						}
					}}
					placeholder={loadingCategories ? "Loading categories..." : "Select a category"}
					className="w-full"
				>
					<Label className="text-sm font-medium text-default">Category</Label>
					<Select.Trigger className="h-11 border border-default text-sm">
						<Select.Value />
						<Select.Indicator />
					</Select.Trigger>
					<FieldError>{errorCategoryId}</FieldError>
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
				<TextField isInvalid={!!errorEventDesc}>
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
								if (errorEventDesc) {
									onClearError("eventDesc");
								}
							}
						}}
						className="text-sm border border-default"
					/>
					<FieldError>{errorEventDesc}</FieldError>
				</TextField>
			</div>
		</Card>
	);
};
