import { useState } from "react";
import { FieldError, Form, Input, InputGroup, Label, TextField } from "@heroui/react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { FcGoogle } from "react-icons/fc";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

import { Alert, Button } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useAuth } from "@/hooks";
import { getMe, loginUser, registerUser } from "@/services/authService";
import { getRegisterSchema } from "@/validations/authValidation";
import { setApiToken } from "@/services/api";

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
				setError(err.response?.data.message || t("auth.register.errors.networkError"));
			} else {
				setError(t("auth.register.errors.defaultError"));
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
			const user = await getMe();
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
		<div className="max-w-md w-full mx-auto my-12 p-8 bg-surface-raised border border-default rounded-2xl shadow-raised">
			<div className="mb-6">
				<span className="text-xs uppercase tracking-wider font-semibold text-primary">
					{t("auth.register.badge")}
				</span>
				<h1 className="font-display text-2xl font-bold text-default mt-1">
					{t("auth.register.title")}
				</h1>
				<p className="text-sm text-secondary mt-1">{t("auth.register.description")}</p>
			</div>

			<Form validationBehavior="aria" className="space-y-4" onSubmit={handleSubmit}>
				{error && (
					<Alert variant="danger" title={t("auth.register.alerts.failedTitle")}>
						{error}
					</Alert>
				)}

				<TextField isInvalid={!!fieldErrors.name} isRequired>
					<Label className="text-sm font-medium text-default">
						{t("auth.fields.name.label")}
					</Label>
					<Input
						name="displayName"
						type="text"
						autoComplete="name"
						placeholder={t("auth.fields.name.placeholder")}
						value={displayName}
						onChange={(e) => {
							setDisplayName(e.target.value);
						}}
					/>
					<FieldError>{fieldErrors.name}</FieldError>
				</TextField>

				<TextField isInvalid={!!fieldErrors.email} isRequired>
					<Label className="text-sm font-medium text-default">
						{t("auth.fields.email.label")}
					</Label>
					<Input
						name="email"
						type="email"
						autoComplete="email"
						placeholder={t("auth.fields.email.placeholder")}
						value={email}
						onChange={(e) => {
							setEmail(e.target.value);
						}}
					/>
					<FieldError>{fieldErrors.email}</FieldError>
				</TextField>

				<TextField isInvalid={!!fieldErrors.password} isRequired>
					<Label className="text-sm font-medium text-default">
						{t("auth.fields.password.label")}
					</Label>
					<InputGroup>
						<InputGroup.Input
							name="password"
							type={showPassword ? "text" : "password"}
							autoComplete="new-password"
							placeholder={t("auth.fields.password.registerPlaceholder")}
							value={password}
							onChange={(e) => {
								setPassword(e.target.value);
							}}
						/>
						<InputGroup.Suffix>
							<button
								type="button"
								onClick={() => setShowPassword(!showPassword)}
								className="text-md text-icon-secondary hover:text-icon-primary cursor-pointer"
								aria-label={
									showPassword
										? t("auth.fields.password.hidePassword")
										: t("auth.fields.password.showPassword")
								}
							>
								{showPassword ? <LuEyeOff /> : <LuEye />}
							</button>
						</InputGroup.Suffix>
					</InputGroup>
					<FieldError>{fieldErrors.password}</FieldError>
				</TextField>

				<TextField isInvalid={!!fieldErrors.confirmPassword} isRequired>
					<Label className="text-sm font-medium text-default">
						{t("auth.fields.confirmPassword.label")}
					</Label>
					<Input
						name="confirmPassword"
						type="password"
						autoComplete="new-password"
						placeholder={t("auth.fields.confirmPassword.placeholder")}
						value={confirmPassword}
						onChange={(e) => {
							setConfirmPassword(e.target.value);
						}}
					/>
					<FieldError>{fieldErrors.confirmPassword}</FieldError>
				</TextField>

				<Button type="submit" isPending={loading} className="w-full">
					{loading ? t("auth.register.submitting") : t("auth.register.submit")}
				</Button>
			</Form>

			<div className="mt-6 flex flex-col gap-4">
				<div className="relative flex items-center justify-center">
					<span className="absolute w-full border-t border-default"></span>
					<span className="relative bg-surface-raised px-3 text-xs uppercase tracking-wider text-secondary">
						{t("auth.orContinueWith")}
					</span>
				</div>

				<Button
					type="button"
					variant="outline"
					className="w-full"
					onClick={handleGoogleLogin}
				>
					<FcGoogle size={20} />
					{t("auth.continueWithGoogle")}
				</Button>
				<p className="text-xs text-center text-secondary">
					{t("auth.register.termsAgreement")}{" "}
					<Link to={ROUTES.TERMS} className="underline hover:text-primary">
						{t("auth.register.termsLink")}
					</Link>{" "}
					{t("common.and")}{" "}
					<Link to={ROUTES.PRIVACY} className="underline hover:text-primary">
						{t("auth.register.privacyLink")}
					</Link>
					.
				</p>
			</div>

			<p className="mt-6 text-center text-sm text-secondary">
				{t("auth.register.alreadyHaveAccount")}{" "}
				<Link to={ROUTES.LOGIN} className="font-medium text-primary hover:underline">
					{t("navigation.login")}
				</Link>
			</p>
		</div>
	);
};
