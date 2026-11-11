import { Button, Alert } from "@/components/ui";
import { Link } from "react-router-dom";
import { ROUTES } from "@/constants";
import { FcGoogle } from "react-icons/fc";
import { LuEyeOff, LuEye } from "react-icons/lu";
import { useState } from "react";
import axios from "axios";
import { useAuth } from "@/hooks";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { loginSchema } from "@/validations/authValidation";
import { z } from "zod";
import { loginUser, getMe } from "@/services/authService";
import { Input, TextField, FieldError, Label, InputGroup } from "@heroui/react";

type FieldErrors = {
	email?: string;
	password?: string;
};

const oauthErrorMessages: Record<string, string> = {
	access_denied: "Google sign-in was canceled. Please try again or use your email and password.",
	account_deactivated: "Your account has been deactivated. Please contact support.",
	session_expired: "Your sign-in session expired. Please try again.",
	missing_authorization_code: "Could not verify your Google account. Please try again.",
	server_error: "Something went wrong on our end. Please try again later.",
};

export const Login = () => {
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

	const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		setLoading(true);
		setError(null);
		setfieldErrors({});
		setSearchParams({});
		const validationRes = loginSchema.safeParse({ email, password });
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
			const user = await getMe(accessToken);
			login(user, accessToken);
			const destination = location.state?.from?.pathname || ROUTES.HOME;
			navigate(destination, { replace: true });
		} catch (err) {
			if (axios.isAxiosError(err)) {
				setError(err.response?.data.message);
			} else {
				setError("Invalid credentials. Please try again.");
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
					Welcome back
				</span>
				<h1 className="font-display text-2xl font-bold text-default mt-1">Log in</h1>
				<p className="text-sm text-secondary mt-1">
					Login to manage tickets and discover your next event.
				</p>
			</div>

			<form noValidate className="space-y-4" onSubmit={handleSubmit}>
				{searchParams.get("registered") === "true" && (
					<Alert variant="success" title="Account created successfully!">
						Please log in with your email and password.
					</Alert>
				)}
				{error && (
					<Alert variant="danger" title="Sign-in Failed">
						{error}
					</Alert>
				)}
				{errorFromUrl && (
					<Alert variant="danger" title="Google authentication failed">
						{oauthErrorMessages[errorFromUrl] ||
							"An unexpected error occurred during sign-in. Please try again."}
					</Alert>
				)}
				<TextField isInvalid={!!fieldErrors.email} isRequired>
					<Label className="text-sm font-medium text-default">Email Address</Label>
					<Input
						name="email"
						type="email"
						autoComplete="email"
						placeholder="you@example.com"
						value={email}
						onChange={(e) => {
							setEmail(e.target.value);
						}}
					/>
					<FieldError>{fieldErrors.email}</FieldError>
				</TextField>

				<TextField isInvalid={!!fieldErrors.password} isRequired>
					<Label className="text-sm font-medium text-default">Password</Label>

					<InputGroup>
						<InputGroup.Input
							name="password"
							type={showPassword ? "text" : "password"}
							autoComplete="current-password"
							placeholder="•••••••••"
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
								aria-label={showPassword ? "Hide password" : "Show password"}
							>
								{showPassword ? <LuEyeOff /> : <LuEye />}
							</button>
						</InputGroup.Suffix>
					</InputGroup>

					<FieldError>{fieldErrors.password}</FieldError>
				</TextField>

				<div className="flex justify-between items-center text-sm pt-1">
					<label className="flex items-center gap-2 cursor-pointer select-none text-secondary">
						<input
							type="checkbox"
							name="remember"
							className="rounded border-input text-primary focus:ring-focused cursor-pointer"
							checked={rememberMe}
							onChange={(e) => setRememberMe(e.target.checked)}
						/>
						<span>Remember me</span>
					</label>
					<Link
						to={ROUTES.FORGET_PASSWORD}
						className="text-primary hover:underline font-medium"
					>
						Forgot Password?
					</Link>
				</div>

				<Button type="submit" isPending={loading} className="w-full">
					{loading ? "Logging in..." : "Log in"}
				</Button>
			</form>

			<div className="mt-6 flex flex-col gap-4">
				<div className="relative flex items-center justify-center">
					<span className="absolute w-full border-t border-default"></span>
					<span className="relative bg-surface-raised px-3 text-xs uppercase tracking-wider text-secondary">
						or continue with
					</span>
				</div>

				<Button
					type="button"
					variant="outline"
					className="w-full"
					onClick={handleGoogleLogin}
				>
					<FcGoogle size={20} />
					Continue with Google
				</Button>
			</div>

			<p className="mt-6 text-center text-sm text-secondary">
				Don't have an account?{" "}
				<Link to={ROUTES.SIGNUP} className="font-medium text-primary hover:underline">
					Create account
				</Link>
			</p>
		</div>
	);
};
