import { Button, Alert } from "@/components/ui";
import { Link } from "react-router-dom";
import { ROUTES } from "@/constants";
import { FcGoogle } from "react-icons/fc";
import { LuEyeOff, LuEye } from "react-icons/lu";
import { useState } from "react";
import axios from "axios";
import { useAuth } from "@/hooks";
import { useNavigate } from "react-router-dom";
import { registerSchema } from "@/validations/authValidation";
import { z } from "zod";
import { registerUser, loginUser, getMe } from "@/services/authService";
import { TextField, Input, Label, FieldError, InputGroup, Form } from "@heroui/react";

type FieldErrors = {
	name?: string;
	email?: string;
	password?: string;
	confirmPassword?: string;
};

export const Register = () => {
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
		const validationRes = registerSchema.safeParse({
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
				setError(
					err.response?.data.message ||
						"Failed to create account. Please check your connection.",
				);
			} else {
				setError("Failed to create account. Please try again.");
			}
			setLoading(false);
			return;
		}
		try {
			const { accessToken } = await loginUser({
				email: validationRes.data.email,
				password: validationRes.data.password,
			});
			const user = await getMe(accessToken);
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
					Join Eventra
				</span>
				<h1 className="font-display text-2xl font-bold text-default mt-1">
					Create your account
				</h1>
				<p className="text-sm text-secondary mt-1">
					Join Eventra and make every experience count.
				</p>
			</div>

			<Form validationBehavior="aria" className="space-y-4" onSubmit={handleSubmit}>
				{error && (
					<Alert variant="danger" title="Sign-up Failed">
						{error}
					</Alert>
				)}

				<TextField isInvalid={!!fieldErrors.name} isRequired>
					<Label className="text-sm font-medium text-default">Name</Label>
					<Input
						name="displayName"
						type="text"
						autoComplete="name"
						placeholder="Your name"
						value={displayName}
						onChange={(e) => {
							setDisplayName(e.target.value);
						}}
					/>
					<FieldError>{fieldErrors.name}</FieldError>
				</TextField>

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
							autoComplete="new-password"
							placeholder="At least 6 characters"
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

				<TextField isInvalid={!!fieldErrors.confirmPassword} isRequired>
					<Label className="text-sm font-medium text-default">Confirm password</Label>
					<Input
						name="confirmPassword"
						type="password"
						autoComplete="new-password"
						placeholder="Repeat your password"
						value={confirmPassword}
						onChange={(e) => {
							setConfirmPassword(e.target.value);
						}}
					/>
					<FieldError>{fieldErrors.confirmPassword}</FieldError>
				</TextField>

				<Button type="submit" isPending={loading} className="w-full">
					{loading ? "Create Account..." : "Create Account"}
				</Button>
			</Form>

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
				<p className="text-xs text-center text-secondary">
					By creating an account, you agree to{" "}
					<Link to={ROUTES.TERMS} className="underline hover:text-primary">
						Terms
					</Link>{" "}
					and{" "}
					<Link to={ROUTES.PRIVACY} className="underline hover:text-primary">
						Privacy Policy
					</Link>
					.
				</p>
			</div>

			<p className="mt-6 text-center text-sm text-secondary">
				Already have an account?{" "}
				<Link to={ROUTES.LOGIN} className="font-medium text-primary hover:underline">
					Log in
				</Link>
			</p>
		</div>
	);
};
