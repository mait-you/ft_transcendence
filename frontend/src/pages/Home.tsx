import Avatar from "@/components/ui/Avatar/Avatar";

export const Home = () => {
	return (
		<div className="mx-auto flex w-full max-w-sm flex-col items-start gap-4 p-6">
			<div className="space-y-6">
				<section>
					<h2>Variants</h2>
					<div className="flex flex-wrap gap-4">
						{(["primary", "secondary", "tertiary"] as const).map((variant) => (
							<div key={variant} className="grid justify-items-center gap-2">
								<Avatar name="Mohamed Ali" variant={variant} />
								<span>{variant}</span>
							</div>
						))}
					</div>
				</section>

				<section>
					<h2>Sizes</h2>
					<div className="flex flex-wrap items-end gap-4">
						{(["sm", "md", "lg", "xl"] as const).map((size) => (
							<div key={size} className="grid justify-items-center gap-2">
								<Avatar name="Mohamed Ali" size={size} />
								<span>{size}</span>
							</div>
						))}
					</div>
				</section>

				<section>
					<h2>Radii</h2>
					<div className="flex flex-wrap gap-4">
						{(["sm", "md", "lg", "full"] as const).map((radius) => (
							<div key={radius} className="grid justify-items-center gap-2">
								<Avatar name="Mohamed Ali" size="lg" radius={radius} />
								<span>{radius}</span>
							</div>
						))}
					</div>
				</section>
			</div>
		</div>
	);
};

export default Home;
