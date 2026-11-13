import { useState } from "react";
import {
	Checkbox,
	FieldError,
	Form,
	Input,
	InputGroup,
	Label,
	Separator,
	TextField,
} from "@heroui/react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { FcGoogle } from "react-icons/fc";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { z } from "zod";

import { Alert, Button } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useAuth } from "@/hooks";
import { getMe, loginUser } from "@/services/authService";
import { getLoginSchema } from "@/validations/authValidation";
import { setApiToken } from "@/services/api";

type FieldErrors = {
	email?: string;
	password?: string;
};

export const Login = () => {
	const { t } = useTranslation();
	const [showPassword, setShowPassword] = useState(false);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [rememberMe, setRememberMe] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [fieldErrors, setfieldErrors] = useState<FieldErrors>({});
	const [searchParams, setSearchParams] = useSearchParams();

	const navigate = useNavigate();
	const location = useLocation();
	const { login } = useAuth();
	const errorFromUrl = searchParams.get("error");

	const getOAuthErrorMessage = (code: string) => {
		switch (code) {
			case "access_denied":
				return t("auth.oauth.errors.accessDenied");
			case "account_deactivated":
				return t("auth.oauth.errors.accountDeactivated");
			case "session_expired":
				return t("auth.oauth.errors.sessionExpired");
			case "missing_authorization_code":
				return t("auth.oauth.errors.missingCode");
			case "server_error":
				return t("auth.oauth.errors.serverError");
			default:
				return t("auth.oauth.errors.unexpected");
		}
	};

	const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
		e.preventDefault();
		setLoading(true);
		setError(null);
		setfieldErrors({});
		setSearchParams({});
		const validationRes = getLoginSchema(t).safeParse({ email, password });
		if (!validationRes.success) {
			const errors = z.flattenError(validationRes.error).fieldErrors;
			setfieldErrors({
				email: errors.email?.[0],
				password: errors.password?.[0],
			});
			setLoading(false);
			return;
		}
		try {
			const { accessToken } = await loginUser({
				email: validationRes.data.email,
				password: validationRes.data.password,
				rememberMe,
			});
			setApiToken(accessToken);
			const user = await getMe();
			login(user, accessToken);
			const destination = location.state?.from?.pathname || ROUTES.HOME;
			navigate(destination, { replace: true });
		} catch (err) {
			if (axios.isAxiosError(err)) {
				setError(err.response?.data.message);
			} else {
				setError(t("auth.login.errors.invalidCredentials"));
			}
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
					{t("auth.login.welcomeBack")}
				</span>
				<h1 className="font-display text-2xl font-bold text-default mt-1">
					{t("navigation.login")}
				</h1>
				<p className="text-sm text-secondary mt-1">{t("auth.login.description")}</p>
			</div>

			<Form validationBehavior="aria" className="space-y-4" onSubmit={handleSubmit}>
				{searchParams.get("registered") === "true" && (
					<Alert variant="success" title={t("auth.login.alerts.registeredTitle")}>
						{t("auth.login.alerts.registeredMessage")}
					</Alert>
				)}
				{error && (
					<Alert variant="danger" title={t("auth.login.alerts.failedTitle")}>
						{error}
					</Alert>
				)}
				{errorFromUrl && (
					<Alert variant="danger" title={t("auth.login.alerts.googleFailedTitle")}>
						{getOAuthErrorMessage(errorFromUrl)}
					</Alert>
				)}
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
						onChange={(e) => setEmail(e.target.value)}
						className="border border-default"
					/>
					<FieldError>{fieldErrors.email}</FieldError>
				</TextField>

				<TextField isInvalid={!!fieldErrors.password} isRequired>
					<Label className="text-sm font-medium text-default">
						{t("auth.fields.password.label")}
					</Label>

					<InputGroup className="border border-default">
						<InputGroup.Input
							name="password"
							type={showPassword ? "text" : "password"}
							autoComplete="current-password"
							placeholder={t("auth.fields.password.placeholder")}
							value={password}
							onChange={(e) => setPassword(e.target.value)}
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

				<div className="flex justify-between items-center text-sm pt-1">
					<Checkbox name="remember" isSelected={rememberMe} onChange={setRememberMe}>
						<Checkbox.Content className="text-secondary">
							<Checkbox.Control>
								<Checkbox.Indicator />
							</Checkbox.Control>
							{t("auth.login.rememberMe")}
						</Checkbox.Content>
					</Checkbox>
					<Link
						to={ROUTES.FORGET_PASSWORD}
						className="text-primary hover:underline font-medium"
					>
						{t("auth.login.forgotPassword")}
					</Link>
				</div>

				<Button type="submit" isPending={loading} className="w-full">
					{loading ? t("auth.login.submitting") : t("navigation.login")}
				</Button>
			</Form>

			<div className="mt-6 flex flex-col gap-4">
				<div className="flex items-center gap-3">
					<Separator className="flex-1" />
					<span className="text-xs text-secondary uppercase">
						{t("auth.orContinueWith")}
					</span>
					<Separator className="flex-1" />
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
			</div>

			<p className="mt-6 text-center text-sm text-secondary">
				{t("auth.login.noAccount")}{" "}
				<Link to={ROUTES.SIGNUP} className="font-medium text-primary hover:underline">
					{t("auth.login.createAccount")}
				</Link>
			</p>
		</div>
	);
};
