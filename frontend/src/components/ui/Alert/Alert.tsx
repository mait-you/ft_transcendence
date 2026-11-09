import { Alert as HeroAlert, type AlertProps as HeroAlertProps } from "@heroui/react";
import type { ReactNode } from "react";
import { alertStyles, statusMap, type AlertRadius, type AlertVariant } from "./alertStyles";
import { LuX } from "react-icons/lu";
import { Button } from "@/components/ui";

export interface AlertProps extends Omit<
	HeroAlertProps,
	"status" | "title" | "children" | "onClose" | "className"
> {
	variant?: AlertVariant;
	radius?: AlertRadius;
	title?: string;
	icon?: ReactNode;
	children?: ReactNode;
	onClose?: () => void;
	className?: string;
}

export const Alert = ({
	variant = "primary",
	radius,
	title,
	icon,
	children,
	onClose,
	className,
	...props
}: AlertProps) => {
	const status = statusMap[variant];
	const styles = alertStyles({ variant, radius, status });

	// TODO: Handle action placement below the message on mobile and beside it at sm and above.
	return (
		<HeroAlert {...props} status={status} className={styles.base({ className })}>
			{icon !== false && (
				<HeroAlert.Indicator className={styles.indicator()}>
					{icon === true ? undefined : icon}
				</HeroAlert.Indicator>
			)}
			<HeroAlert.Content className={styles.content()}>
				{title && <HeroAlert.Title className={styles.title()}>{title}</HeroAlert.Title>}

				{children !== undefined && children !== null && (
					<HeroAlert.Description className={styles.description()}>
						{children}
					</HeroAlert.Description>
				)}
			</HeroAlert.Content>

			{onClose && (
				<Button variant="ghost" isIconOnly aria-label="Close alert" onClick={onClose}>
					<LuX />
				</Button>
			)}
		</HeroAlert>
	);
};

export default Alert;
