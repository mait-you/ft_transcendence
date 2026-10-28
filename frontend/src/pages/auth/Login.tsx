import { Field, Input, Button } from "@/components/ui";
import { Link } from "react-router-dom";
import { ROUTES } from "@/constants";
import { FcGoogle } from "react-icons/fc";
import { LuEyeOff, LuEye } from "react-icons/lu";
import { useState } from "react";

export const Login = () => {
	const [showPassword, setShowPassword] = useState(false);
	return (
		<div className="max-w-md w-full mx-auto my-12 p-8 bg-bg-default border border-border-default rounded-2xl shadow-sm">
			<div className="mb-6">
				<span className="text-xs uppercase tracking-wider font-semibold text-text-primary">
					Welcome back
				</span>
				<h1 className="font-display text-2xl font-bold text-text-default mt-1">Log in</h1>
				<p className="text-sm text-text-secondary mt-1">
					Login to manage tickets and discover your next event.
				</p>
			</div>

			<form className="space-y-4">
				<Field label="Email Address" required>
					<Input type="email" placeholder="you@example.com" />
				</Field>

				<Field label="Password" required>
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
						placeholder="•••••••••"
					/>
				</Field>

				<div className="flex justify-between items-center text-sm pt-1">
					<label className="flex items-center gap-2 cursor-pointer select-none text-text-secondary">
						<input
							type="checkbox"
							name="remember"
							className="rounded border-border-default text-text-primary focus:ring-primary-500 cursor-pointer"
						/>
						<span>Remember me</span>
					</label>
					<Link
						to={ROUTES.FORGET_PASSWORD}
						className="text-text-primary hover:underline font-medium"
					>
						Forgot Password?
					</Link>
				</div>

				<Button type="submit" className="w-full">
					Log in
				</Button>
			</form>

			<div className="mt-6 flex flex-col gap-4">
				<div className="relative flex items-center justify-center">
					<span className="absolute w-full border-t border-border-default"></span>
					<span className="relative bg-bg-default px-3 text-xs uppercase tracking-wider text-text-secondary">
						or continue with
					</span>
				</div>

				<Button variant="outline" className="w-full" leftIcon={<FcGoogle size={20} />}>
					Continue with Google
				</Button>
			</div>

			<p className="mt-6 text-center text-sm text-text-secondary">
				Don't have an account?{" "}
				<Link to={ROUTES.SIGNUP} className="font-medium text-text-primary hover:underline">
					Create account
				</Link>
			</p>
		</div>
	);
};
