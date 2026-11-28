import { useState } from "react";
import { Card, Description, FieldError, Input, Label, TextField } from "@heroui/react";
import { LuImage } from "react-icons/lu";

interface EventMediaCardProps {
	coverImage: string;
	setCoverImage: (val: string) => void;
	error?: string;
	onClearError: () => void;
}

export const EventMediaCard = ({
	coverImage,
	setCoverImage,
	error,
	onClearError,
}: EventMediaCardProps) => {
	const [imageError, setImageError] = useState(false);

	return (
		<Card className="border border-default bg-surface p-6 rounded-xl shadow-sm space-y-5">
			<Card.Header>
				<Card.Title className="text-lg font-bold text-default">Event Media</Card.Title>
				<Card.Description className="text-sm text-secondary">
					Add a cover image URL to make your event stand out.
				</Card.Description>
			</Card.Header>

			<div className="space-y-4">
				<TextField isInvalid={!!error}>
					<Label className="text-sm font-medium text-default">Cover Image URL</Label>
					<Input
						type="url"
						name="coverImage"
						placeholder="https://images.unsplash.com/photo-..."
						value={coverImage}
						onChange={(e) => {
							setCoverImage(e.target.value);
							setImageError(false);
							if (error) {
								onClearError();
							}
						}}
						className="h-11 text-sm border border-default"
					/>
					<Description className="text-xs text-secondary">
						Provide a direct public image link (PNG, JPG, or WebP).
					</Description>
					<FieldError>{error}</FieldError>
				</TextField>

				{coverImage && !imageError ? (
					<div className="relative aspect-video w-full max-w-md overflow-hidden rounded-xl border border-default bg-surface-sunken group">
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
		</Card>
	);
};
