import { Field, Input, Button, Alert } from "@/components/ui";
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
	const [agree, setAgree] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [fieldErrors, setfieldErrors] = useState<FieldErrors>({});

	const navigate = useNavigate();
	const { login } = useAuth();

	const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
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
		if (!agree) {
			setError("You must agree to Eventra's Terms and Privacy Policy.");
			setLoading(false);
			return;
		}
		try {
			await registerUser({ displayName, email, password });
			const { accessToken } = await loginUser({ email, password });
			const user = await getMe(accessToken);
			login(user, accessToken);
			navigate(ROUTES.HOME, { replace: true });
		} catch (err) {
			if (axios.isAxiosError(err)) {
				setError(
					err.response?.data.message ||
						"Failed to create account. Please check your connection.",
				);
			} else {
				setError("Failed to create account. Please try again.");
			}
		} finally {
			setLoading(false);
		}
	};

	const handleGoogleLogin = () => {
		window.location.href = `${import.meta.env.VITE_API_URL || ""}/api/auth/google`;
	};

	return (
		<div className="max-w-md w-full mx-auto my-12 p-8 bg-bg-default border border-border-default rounded-2xl shadow-sm">
			<div className="mb-6">
				<span className="text-xs uppercase tracking-wider font-semibold text-text-primary">
					Join Eventra
				</span>
				<h1 className="font-display text-2xl font-bold text-text-default mt-1">
					Create your account
				</h1>
				<p className="text-sm text-text-secondary mt-1">
					Join Eventra and make every experience count.
				</p>
			</div>

			<form noValidate className="space-y-4" onSubmit={handleSubmit}>
				{error && (
					<Alert variant="error" title="Sign-up Failed">
						{error}
					</Alert>
				)}

				{/* Name */}
				<Field label="Name" error={fieldErrors.name} required>
					<Input
						type="text"
						placeholder="your name"
						value={displayName}
						onChange={(e) => {
							setDisplayName(e.target.value);
						}}
					/>
				</Field>

				{/* email */}
				<Field label="Email Address" error={fieldErrors.email} required>
					<Input
						type="email"
						placeholder="you@example.com"
						value={email}
						onChange={(e) => {
							setEmail(e.target.value);
						}}
					/>
				</Field>

				{/* Passowrd */}
				<Field label="Password" error={fieldErrors.password} required>
					<Input
						rightIcon={
							<button
								type="button"
								onClick={() => setShowPassword(!showPassword)}
								className="text-md text-text-secondary hover:text-text-primary cursor-pointer"
							>
								{showPassword ? <LuEyeOff /> : <LuEye />}
							</button>
						}
						type={showPassword ? "text" : "password"}
						placeholder="At least 6 characters"
						value={password}
						onChange={(e) => {
							setPassword(e.target.value);
						}}
					/>
				</Field>

				{/* Confirm Passowrd */}
				<Field label="Confirm password" error={fieldErrors.confirmPassword} required>
					<Input
						type="password"
						placeholder="Reapeat your password"
						value={confirmPassword}
						onChange={(e) => {
							setConfirmPassword(e.target.value);
						}}
					/>
				</Field>

				<div className="text-xs pt-1">
					<label className="flex items-center gap-2 cursor-pointer select-none text-text-secondary">
						<input
							type="checkbox"
							name="remember"
							className="rounded border-border-default text-text-primary focus:ring-primary-500 cursor-pointer"
							checked={agree}
							onChange={(e) => setAgree(e.target.checked)}
						/>
						<span>I agree to Eventra's Terms and Privacy Policy.</span>
					</label>
				</div>

				<Button type="submit" loading={loading} className="w-full">
					{loading ? "Create Account..." : "Create Account"}
				</Button>
			</form>

			<div className="mt-6 flex flex-col gap-4">
				<div className="relative flex items-center justify-center">
					<span className="absolute w-full border-t border-border-default"></span>
					<span className="relative bg-bg-default px-3 text-xs uppercase tracking-wider text-text-secondary">
						or continue with
					</span>
				</div>

				<Button
					type="button"
					variant="outline"
					className="w-full"
					onClick={handleGoogleLogin}
					leftIcon={<FcGoogle size={20} />}
				>
					Continue with Google
				</Button>
			</div>

			<p className="mt-6 text-center text-sm text-text-secondary">
				Already have an account?{" "}
				<Link to={ROUTES.LOGIN} className="font-medium text-text-primary hover:underline">
					Log in
				</Link>
			</p>
		</div>
	);
};
