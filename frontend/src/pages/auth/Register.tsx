import { useState } from "react";
import { FieldError, Form, Input, InputGroup, Label, TextField } from "@heroui/react";
import axios from "axios";
import { FcGoogle } from "react-icons/fc";
import { useTranslation } from "react-i18next";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

import { Alert, Button } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useAuth } from "@/hooks";
import { setApiToken } from "@/services/api";
import { loginUser, registerUser } from "@/services/authService";
import { fetchMyProfile } from "@/services/userService";
import { getRegisterSchema } from "@/validations/authValidation";
import { AuthLayout } from "@/components/layout/AuthLayout";

type FieldErrors = {
	name?: string;
	email?: string;
	password?: string;
	confirmPassword?: string;
};

export const Register = () => {
	const { t } = useTranslation();
	const [showPassword, setShowPassword] = useState(false);
	const [displayName, setDisplayName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [fieldErrors, setfieldErrors] = useState<FieldErrors>({});

	const navigate = useNavigate();
	const { login } = useAuth();

	const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
		e.preventDefault();
		setLoading(true);
		setError(null);
		setfieldErrors({});
		const validationRes = getRegisterSchema(t).safeParse({
			displayName,
			email,
			password,
			confirmPassword,
		});
		if (!validationRes.success) {
			const errors = z.flattenError(validationRes.error).fieldErrors;
			setfieldErrors({
				name: errors.displayName?.[0],
				email: errors.email?.[0],
				password: errors.password?.[0],
				confirmPassword: errors.confirmPassword?.[0],
			});
			setLoading(false);
			return;
		}
		try {
			await registerUser({
				displayName: validationRes.data.displayName,
				email: validationRes.data.email,
				password: validationRes.data.password,
			});
		} catch (err) {
			if (axios.isAxiosError(err)) {
				setError(err.response?.data.message || t("Register.networkError"));
			} else {
				setError(t("Register.defaultError"));
			}
			setLoading(false);
			return;
		}
		try {
			const { accessToken } = await loginUser({
				email: validationRes.data.email,
				password: validationRes.data.password,
			});
			setApiToken(accessToken);
			const user = await fetchMyProfile();
			login(user, accessToken);
			navigate(ROUTES.HOME, { replace: true });
		} catch (err) {
			console.error("Auto-login failed after registration:", err);
			navigate(`${ROUTES.LOGIN}?registered=true`, { replace: true });
		} finally {
			setLoading(false);
		}
	};

	const handleGoogleLogin = () => {
		window.location.href = `${import.meta.env.VITE_API_URL || ""}/api/auth/google`;
	};

	return (
		<AuthLayout>
			<div className="mb-6">
				<span className="text-sm uppercase tracking-wider font-semibold text-primary">
					{t("Register.badge")}
				</span>
				<h1 className="font-display text-3xl font-bold text-default mt-1">
					{t("Register.title")}
				</h1>
				<p className="text-md text-secondary mt-1">{t("Register.description")}</p>
			</div>

			<Form validationBehavior="aria" className="space-y-4" onSubmit={handleSubmit}>
				{error && (
					<div role="alert">
						<Alert variant="danger" title={t("Register.failedTitle")}>
							{error}
						</Alert>
					</div>
				)}

				<TextField isInvalid={!!fieldErrors.name} isRequired>
					<Label className="text-md font-medium text-default">
						{t("Register.nameLabel")}
					</Label>
					<Input
						name="displayName"
						type="text"
						autoComplete="name"
						placeholder={t("Register.namePlaceholder")}
						value={displayName}
						onChange={(e) => {
							setDisplayName(e.target.value);
						}}
						className="h-11 text-md border border-default"
					/>
					<FieldError>{fieldErrors.name}</FieldError>
				</TextField>

				<TextField isInvalid={!!fieldErrors.email} isRequired>
					<Label className="text-md font-medium text-default">
						{t("Register.emailLabel")}
					</Label>
					<Input
						name="email"
						type="email"
						autoComplete="email"
						placeholder={t("Register.emailPlaceholder")}
						value={email}
						onChange={(e) => {
							setEmail(e.target.value);
						}}
						className="h-11 text-md border border-default"
					/>
					<FieldError>{fieldErrors.email}</FieldError>
				</TextField>

				<TextField isInvalid={!!fieldErrors.password} isRequired>
					<Label className="text-md font-medium text-default">
						{t("Register.passwordLabel")}
					</Label>
					<InputGroup className="h-11 border border-default">
						<InputGroup.Input
							name="password"
							type={showPassword ? "text" : "password"}
							autoComplete="new-password"
							placeholder={t("Register.passwordPlaceholder")}
							value={password}
							onChange={(e) => {
								setPassword(e.target.value);
							}}
							className="text-md"
						/>
						<InputGroup.Suffix>
							<Button
								variant="ghost"
								size="sm"
								isIconOnly
								onClick={() => setShowPassword(!showPassword)}
								aria-label={
									showPassword
										? t("Register.hidePassword")
										: t("Register.showPassword")
								}
								className="max-w-max"
							>
								{showPassword ? (
									<LuEyeOff aria-hidden="true" />
								) : (
									<LuEye aria-hidden="true" />
								)}
							</Button>
						</InputGroup.Suffix>
					</InputGroup>
					<FieldError>{fieldErrors.password}</FieldError>
				</TextField>

				<TextField isInvalid={!!fieldErrors.confirmPassword} isRequired>
					<Label className="text-md font-medium text-default">
						{t("Register.confirmPasswordLabel")}
					</Label>
					<Input
						name="confirmPassword"
						type="password"
						autoComplete="new-password"
						placeholder={t("Register.confirmPasswordPlaceholder")}
						value={confirmPassword}
						onChange={(e) => {
							setConfirmPassword(e.target.value);
						}}
						className="h-11 text-md border border-default"
					/>
					<FieldError>{fieldErrors.confirmPassword}</FieldError>
				</TextField>

				<Button type="submit" size="lg" isPending={loading} className="w-full h-11 text-md">
					{loading ? t("Register.submitting") : t("Register.submit")}
				</Button>
			</Form>

			<div className="mt-6 flex flex-col gap-4">
				<div className="relative flex items-center justify-center">
					<span className="absolute w-full border-t border-default"></span>
					<span className="relative bg-surface-raised px-3 text-md uppercase tracking-wider text-secondary">
						{t("Register.orContinueWith")}
					</span>
				</div>

				<Button
					type="button"
					size="lg"
					variant="outline"
					className="w-full gap-3"
					onClick={handleGoogleLogin}
				>
					<FcGoogle aria-hidden="true" />
					{t("Register.continueWithGoogle")}
				</Button>
				<p className="text-sm text-center text-secondary">
					{t("Register.termsAgreement")}{" "}
					<Link to={ROUTES.TERMS} className="underline hover:text-primary">
						{t("Register.termsLink")}
					</Link>{" "}
					{t("Register.and")}{" "}
					<Link to={ROUTES.PRIVACY} className="underline hover:text-primary">
						{t("Register.privacyLink")}
					</Link>
					.
				</p>
			</div>

			<p className="mt-6 text-center text-md text-secondary">
				{t("Register.alreadyHaveAccount")}{" "}
				<Link to={ROUTES.LOGIN} className="font-medium text-primary hover:underline">
					{t("Register.loginLink")}
				</Link>
			</p>
		</AuthLayout>
	);
};

export default Register;
