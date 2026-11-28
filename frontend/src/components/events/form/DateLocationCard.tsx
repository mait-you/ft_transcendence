import { Card, FieldError, Input, Label, TextField } from "@heroui/react";

interface DateLocationCardProps {
	startDate: string;
	setStartDate: (val: string) => void;
	endDate: string;
	setEndDate: (val: string) => void;
	eventLocation: string;
	setEventLocation: (val: string) => void;
	minDateTime: string;
	errorStartDate?: string;
	errorEndDate?: string;
	errorEventLocation?: string;
	onClearError: (field: "startDate" | "endDate" | "eventLocation") => void;
}

export const DateLocationCard = ({
	startDate,
	setStartDate,
	endDate,
	setEndDate,
	eventLocation,
	setEventLocation,
	minDateTime,
	errorStartDate,
	errorEndDate,
	errorEventLocation,
	onClearError,
}: DateLocationCardProps) => {
	return (
		<Card className="border border-default bg-surface p-6 rounded-xl shadow-sm space-y-5">
			<Card.Header>
				<Card.Title className="text-lg font-bold text-default">Date & Location</Card.Title>
				<Card.Description className="text-sm text-secondary">
					When and where will your event take place?
				</Card.Description>
			</Card.Header>

			<div className="space-y-4">
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					{/* Start Date */}
					<TextField isRequired isInvalid={!!errorStartDate}>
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
								if (errorStartDate) {
									onClearError("startDate");
								}
							}}
							className="h-11 text-sm border border-default"
						/>
						<FieldError>{errorStartDate}</FieldError>
					</TextField>

					{/* End Date */}
					<TextField isRequired isInvalid={!!errorEndDate}>
						<Label className="text-sm font-medium text-default">End Date & Time</Label>
						<Input
							type="datetime-local"
							name="endDate"
							min={startDate || minDateTime}
							value={endDate}
							onChange={(e) => {
								setEndDate(e.target.value);
								if (errorEndDate) {
									onClearError("endDate");
								}
							}}
							className="h-11 text-sm border border-default"
						/>
						<FieldError>{errorEndDate}</FieldError>
					</TextField>
				</div>

				{/* Location */}
				<TextField isRequired isInvalid={!!errorEventLocation}>
					<Label className="text-sm font-medium text-default">Venue / Location</Label>
					<Input
						name="eventLocation"
						placeholder="e.g. Grand Theatre, Casablanca or Online (Zoom)"
						value={eventLocation}
						onChange={(e) => {
							setEventLocation(e.target.value);
							if (errorEventLocation) {
								onClearError("eventLocation");
							}
						}}
						className="h-11 text-sm border border-default"
					/>
					<FieldError>{errorEventLocation}</FieldError>
				</TextField>
			</div>
		</Card>
	);
};
