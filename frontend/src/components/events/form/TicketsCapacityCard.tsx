import { Card, Description, FieldError, Input, Label, Switch, TextField } from "@heroui/react";

interface TicketsCapacityCardProps {
	isFree: boolean;
	setIsFree: (val: boolean) => void;
	price: number;
	setPrice: (val: number) => void;
	eventCapacity: string;
	setEventCapacity: (val: string) => void;
	errorPrice?: string;
	errorEventCapacity?: string;
	onClearError: (field: "price" | "eventCapacity") => void;
}

export const TicketsCapacityCard = ({
	isFree,
	setIsFree,
	price,
	setPrice,
	eventCapacity,
	setEventCapacity,
	errorPrice,
	errorEventCapacity,
	onClearError,
}: TicketsCapacityCardProps) => {
	return (
		<Card className="border border-default bg-surface p-6 rounded-xl shadow-sm space-y-5">
			<Card.Header>
				<Card.Title className="text-lg font-bold text-default">
					Tickets & Capacity
				</Card.Title>
				<Card.Description className="text-sm text-secondary">
					Configure ticket pricing and optional attendance limits.
				</Card.Description>
			</Card.Header>

			<div className="space-y-4">
				{/* Free Switch */}
				<div className="space-y-1">
					<Switch
						isSelected={isFree}
						onChange={(checked) => {
							setIsFree(checked);
							if (checked) {
								setPrice(0);
								if (errorPrice) {
									onClearError("price");
								}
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
					<TextField isInvalid={!!errorPrice} isDisabled={isFree}>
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
								if (errorPrice) {
									onClearError("price");
								}
							}}
							className="h-11 text-sm border border-default disabled:opacity-50"
						/>
						<Description className="text-xs text-secondary">
							{isFree
								? "Disabled because event is free"
								: "Price per attendee ticket"}
						</Description>
						<FieldError>{errorPrice}</FieldError>
					</TextField>

					{/* Capacity */}
					<TextField isInvalid={!!errorEventCapacity}>
						<Label className="text-sm font-medium text-default">Maximum Capacity</Label>
						<Input
							type="number"
							min="1"
							step="1"
							placeholder="e.g. 250 (leave empty if unlimited)"
							value={eventCapacity}
							onChange={(e) => {
								setEventCapacity(e.target.value);
								if (errorEventCapacity) {
									onClearError("eventCapacity");
								}
							}}
							className="h-11 text-sm border border-default"
						/>
						<Description className="text-xs text-secondary">
							Total tickets available (leave empty if unlimited)
						</Description>
						<FieldError>{errorEventCapacity}</FieldError>
					</TextField>
				</div>
			</div>
		</Card>
	);
};
