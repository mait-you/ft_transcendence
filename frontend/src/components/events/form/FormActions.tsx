import { Button } from "@/components/ui";

interface FormActionsProps {
	submittingAction: "draft" | "review" | null;
	isDisabled: boolean;
	onCancel: () => void;
	onSaveDraft: () => void;
}

export const FormActions = ({
	submittingAction,
	isDisabled,
	onCancel,
	onSaveDraft,
}: FormActionsProps) => {
	return (
		<div className="flex justify-between items-center pt-2 w-full">
			<Button
				variant="outline"
				type="button"
				size="lg"
				isDisabled={isDisabled}
				onClick={onCancel}
			>
				Cancel
			</Button>

			<div className="flex gap-3">
				<Button
					variant="secondary"
					type="button"
					size="lg"
					isPending={submittingAction === "draft"}
					isDisabled={isDisabled}
					onClick={onSaveDraft}
				>
					Save as Draft
				</Button>

				<Button
					variant="primary"
					type="submit"
					size="lg"
					isPending={submittingAction === "review"}
					isDisabled={isDisabled}
				>
					Submit Review
				</Button>
			</div>
		</div>
	);
};
