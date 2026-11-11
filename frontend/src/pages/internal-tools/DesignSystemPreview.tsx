import { useState } from "react";
import { Button, Chip, Alert, Avatar } from "@/components/ui";
import { TextField, Input, TextArea, Label, Description, FieldError, Modal } from "@heroui/react";
import { LuPlus, LuCheck, LuTrash2, LuCalendar, LuInfo } from "react-icons/lu";

export const DesignSystemPreview = () => {
	// Modal demo state
	const [isModalOpen, setIsModalOpen] = useState(false);

	// Alert demo state
	const [showAlert, setShowAlert] = useState(true);

	// Form playground state
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		bio: "",
	});
	const [formError, setFormError] = useState(false);

	return (
		<div className="min-h-screen bg-surface px-4 py-12 md:px-8 lg:px-12">
			<div className="mx-auto max-w-6xl space-y-12">
				{/* Header */}
				<header className="flex flex-col gap-3 border-b-thin border-default pb-8">
					<div className="flex items-center gap-3">
						<Chip variant="primary" size="md">
							Internal Tool
						</Chip>
						<span className="text-xs font-mono text-tertiary">
							/design-system (7itach hadi temp page generatha kamlha b AI :) )
						</span>
					</div>

					<h1 className="font-display text-3xl font-bold tracking-tight text-default md:text-5xl">
						Design System & Component Catalog
					</h1>

					<p className="max-w-3xl text-sm text-secondary md:text-base">
						A live visual inventory and reference table of all UI primitives, design
						tokens, and form controls in the Event Platform. Use this catalog to verify
						styling consistency and understand component APIs.
					</p>
				</header>

				{/* 1. Design Tokens Table */}
				<section className="space-y-6 rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<div>
						<h2 className="font-display text-xl font-bold text-default">
							1. Design Tokens Reference
						</h2>
						<p className="text-sm text-secondary">
							Core semantic colors, typography, border widths, and icon sizing scales.
						</p>
					</div>

					<div className="overflow-x-auto">
						<table className="w-full text-start text-sm">
							<thead>
								<tr className="border-b-thin border-default text-tertiary">
									<th className="py-2 pe-4 font-medium">Category</th>
									<th className="py-2 pe-4 font-medium">Token / Utility Class</th>
									<th className="py-2 pe-4 font-medium">Preview / Swatch</th>
									<th className="py-2 font-medium">Description</th>
								</tr>
							</thead>
							<tbody className="divide-y-thin divide-default text-default">
								<tr>
									<td className="py-3 pe-4 font-medium">Primary Brand</td>
									<td className="py-3 pe-4 font-mono text-xs text-primary">
										bg-primary
									</td>
									<td className="py-3 pe-4">
										<div className="size-6 rounded-md bg-primary" />
									</td>
									<td className="py-3 text-secondary">
										Main brand accent, primary CTA background
									</td>
								</tr>
								<tr>
									<td className="py-3 pe-4 font-medium">Brand Subdued</td>
									<td className="py-3 pe-4 font-mono text-xs text-primary">
										bg-primary-secondary
									</td>
									<td className="py-3 pe-4">
										<div className="size-6 rounded-md border-thin border-primary/30 bg-primary-secondary" />
									</td>
									<td className="py-3 text-secondary">
										Tinted surface for badges, alerts, active nav items
									</td>
								</tr>
								<tr>
									<td className="py-3 pe-4 font-medium">Surface Default</td>
									<td className="py-3 pe-4 font-mono text-xs">bg-surface</td>
									<td className="py-3 pe-4">
										<div className="size-6 rounded-md border-thin border-default bg-surface" />
									</td>
									<td className="py-3 text-secondary">
										App canvas and default background
									</td>
								</tr>
								<tr>
									<td className="py-3 pe-4 font-medium">Surface Sunken</td>
									<td className="py-3 pe-4 font-mono text-xs">
										bg-surface-sunken
									</td>
									<td className="py-3 pe-4">
										<div className="size-6 rounded-md border-thin border-default bg-surface-sunken" />
									</td>
									<td className="py-3 text-secondary">
										Sunken container, footer, and contrast background
									</td>
								</tr>
								<tr>
									<td className="py-3 pe-4 font-medium">Surface Raised</td>
									<td className="py-3 pe-4 font-mono text-xs">
										bg-surface-raised
									</td>
									<td className="py-3 pe-4">
										<div className="size-6 rounded-md border-thin border-default bg-surface-raised" />
									</td>
									<td className="py-3 text-secondary">
										Raised cards, popovers, and elevation containers
									</td>
								</tr>
								<tr>
									<td className="py-3 pe-4 font-medium">Success Status</td>
									<td className="py-3 pe-4 font-mono text-xs text-success">
										bg-success-secondary
									</td>
									<td className="py-3 pe-4">
										<div className="size-6 rounded-md bg-success-secondary" />
									</td>
									<td className="py-3 text-secondary">
										Success alerts, positive badges, confirmation chips
									</td>
								</tr>
								<tr>
									<td className="py-3 pe-4 font-medium">Warning Status</td>
									<td className="py-3 pe-4 font-mono text-xs text-warning">
										bg-warning-secondary
									</td>
									<td className="py-3 pe-4">
										<div className="size-6 rounded-md bg-warning-secondary" />
									</td>
									<td className="py-3 text-secondary">
										Pending states, warnings, caution alerts
									</td>
								</tr>
								<tr>
									<td className="py-3 pe-4 font-medium">Error / Danger</td>
									<td className="py-3 pe-4 font-mono text-xs text-danger">
										bg-danger-secondary
									</td>
									<td className="py-3 pe-4">
										<div className="size-6 rounded-md bg-danger-secondary" />
									</td>
									<td className="py-3 text-secondary">
										Validation errors, delete buttons, error alerts
									</td>
								</tr>
								<tr>
									<td className="py-3 pe-4 font-medium">Icon Sizing</td>
									<td className="py-3 pe-4 font-mono text-xs">
										size-icon-sm / md / lg
									</td>
									<td className="py-3 pe-4">
										<div className="flex items-center gap-2 text-icon-secondary">
											<LuInfo className="size-icon-sm" />
											<LuInfo className="size-icon-md" />
											<LuInfo className="size-icon-lg" />
										</div>
									</td>
									<td className="py-3 text-secondary">
										Standard icon scales: 16px (sm), 20px (md), 24px (lg)
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</section>

				{/* 2. Button Component */}
				<section className="space-y-6 rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<div>
						<h2 className="font-display text-xl font-bold text-default">
							2. Button Component
						</h2>
						<p className="text-sm text-secondary">
							Always renders a native{" "}
							<code className="font-mono text-xs">&lt;button&gt;</code>. Supports
							variants, sizes, icon slots, and loading state.
						</p>
					</div>

					{/* Live Demos */}
					<div className="space-y-4 rounded-lg bg-surface p-4">
						<h3 className="text-xs font-semibold uppercase tracking-wider text-tertiary">
							Live Examples
						</h3>

						{/* Variants */}
						<div className="flex flex-wrap items-center gap-3">
							<Button variant="primary">Primary</Button>
							<Button variant="secondary">Secondary</Button>
							<Button variant="outline">Outline</Button>
							<Button variant="danger">Danger</Button>
							<Button variant="ghost">Ghost Style</Button>
						</div>

						{/* Sizes */}
						<div className="flex flex-wrap items-center gap-3">
							<Button size="sm">Small (sm)</Button>
							<Button size="md">Medium (md)</Button>
							<Button size="lg">Large (lg)</Button>
						</div>

						{/* Icons & States */}
						<div className="flex flex-wrap items-center gap-3">
							<Button>
								<LuPlus className="size-icon-sm" /> Add Item
							</Button>
							<Button>
								Saved <LuCheck className="size-icon-sm" />
							</Button>
							<Button isPending>Loading</Button>
							<Button isDisabled>Disabled</Button>
							<Button variant="outline" isIconOnly size="sm" aria-label="Delete">
								<LuTrash2 className="size-icon-sm" />
							</Button>
						</div>
					</div>

					{/* Props Table */}
					<div className="overflow-x-auto">
						<table className="w-full text-start text-sm">
							<thead>
								<tr className="border-b-thin border-default text-tertiary">
									<th className="py-2 pe-4 font-medium">Prop</th>
									<th className="py-2 pe-4 font-medium">Type</th>
									<th className="py-2 pe-4 font-medium">Default</th>
									<th className="py-2 font-medium">Description</th>
								</tr>
							</thead>
							<tbody className="divide-y-thin divide-default text-default font-mono text-xs">
								<tr>
									<td className="py-2.5 pe-4 font-semibold text-primary">
										variant
									</td>
									<td className="py-2.5 pe-4 text-secondary">
										'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost' |
										'danger' | 'danger-soft'
									</td>
									<td className="py-2.5 pe-4 text-tertiary">'primary'</td>
									<td className="py-2.5 font-sans text-secondary">
										Visual appearance theme
									</td>
								</tr>
								<tr>
									<td className="py-2.5 pe-4 font-semibold text-primary">size</td>
									<td className="py-2.5 pe-4 text-secondary">
										'sm' | 'md' | 'lg'
									</td>
									<td className="py-2.5 pe-4 text-tertiary">'md'</td>
									<td className="py-2.5 font-sans text-secondary">
										Height, padding, and text size
									</td>
								</tr>
								<tr>
									<td className="py-2.5 pe-4 font-semibold text-primary">
										isPending
									</td>
									<td className="py-2.5 pe-4 text-secondary">boolean</td>
									<td className="py-2.5 pe-4 text-tertiary">false</td>
									<td className="py-2.5 font-sans text-secondary">
										Renders a spinner and disables interaction
									</td>
								</tr>
								<tr>
									<td className="py-2.5 pe-4 font-semibold text-primary">
										isIconOnly
									</td>
									<td className="py-2.5 pe-4 text-secondary">boolean</td>
									<td className="py-2.5 pe-4 text-tertiary">false</td>
									<td className="py-2.5 font-sans text-secondary">
										Formats button as square for standalone icons
									</td>
								</tr>
								<tr>
									<td className="py-2.5 pe-4 font-semibold text-primary">
										isDisabled
									</td>
									<td className="py-2.5 pe-4 text-secondary">boolean</td>
									<td className="py-2.5 pe-4 text-tertiary">false</td>
									<td className="py-2.5 font-sans text-secondary">
										Disables button interactions
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</section>

				{/* 3. Chip Component */}
				<section className="space-y-6 rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<div>
						<h2 className="font-display text-xl font-bold text-default">
							3. Chip Component
						</h2>
						<p className="text-sm text-secondary">
							Compact status tags and category pills.
						</p>
					</div>

					<div className="space-y-4 rounded-lg bg-surface p-4">
						<h3 className="text-xs font-semibold uppercase tracking-wider text-tertiary">
							Live Examples
						</h3>

						<div className="flex flex-wrap items-center gap-3">
							<Chip variant="primary">Technology</Chip>
							<Chip variant="secondary">Community</Chip>
							<Chip color="success" variant="secondary">
								Published
							</Chip>
							<Chip color="warning" variant="secondary">
								Pending Review
							</Chip>
							<Chip color="danger" variant="secondary">
								Sold Out
							</Chip>
							<Chip variant="outline" radius="md">
								Outline Rounded
							</Chip>
							<Chip size="sm" color="success" variant="secondary">
								Small
							</Chip>
							<Chip size="lg" variant="primary">
								Large
							</Chip>
						</div>
					</div>

					{/* Props Table */}
					<div className="overflow-x-auto">
						<table className="w-full text-start text-sm">
							<thead>
								<tr className="border-b-thin border-default text-tertiary">
									<th className="py-2 pe-4 font-medium">Prop</th>
									<th className="py-2 pe-4 font-medium">Type</th>
									<th className="py-2 pe-4 font-medium">Default</th>
									<th className="py-2 font-medium">Description</th>
								</tr>
							</thead>
							<tbody className="divide-y-thin divide-default text-default font-mono text-xs">
								<tr>
									<td className="py-2.5 pe-4 font-semibold text-primary">
										variant
									</td>
									<td className="py-2.5 pe-4 text-secondary">
										'primary' | 'secondary' | 'outline'
									</td>
									<td className="py-2.5 pe-4 text-tertiary">'primary'</td>
									<td className="py-2.5 font-sans text-secondary">
										Variant style
									</td>
								</tr>
								<tr>
									<td className="py-2.5 pe-4 font-semibold text-primary">
										color
									</td>
									<td className="py-2.5 pe-4 text-secondary">
										'default' | 'primary' | 'secondary' | 'success' | 'warning'
										| 'danger'
									</td>
									<td className="py-2.5 pe-4 text-tertiary">'default'</td>
									<td className="py-2.5 font-sans text-secondary">Color theme</td>
								</tr>
								<tr>
									<td className="py-2.5 pe-4 font-semibold text-primary">size</td>
									<td className="py-2.5 pe-4 text-secondary">
										'sm' | 'md' | 'lg'
									</td>
									<td className="py-2.5 pe-4 text-tertiary">'md'</td>
									<td className="py-2.5 font-sans text-secondary">Chip size</td>
								</tr>
							</tbody>
						</table>
					</div>
				</section>

				{/* 4. Alert Component */}
				<section className="space-y-6 rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<div>
						<h2 className="font-display text-xl font-bold text-default">
							4. Alert Component
						</h2>
						<p className="text-sm text-secondary">
							Contextual feedback and system status banners.
						</p>
					</div>

					<div className="space-y-3 rounded-lg bg-surface p-4">
						<Alert variant="primary" title="Information Note">
							Registration closes 24 hours prior to event start.
						</Alert>

						<Alert variant="success" title="Success!">
							Your ticket reservation was confirmed.
						</Alert>

						<Alert variant="warning" title="Warning">
							Only 3 seats remaining for this session.
						</Alert>

						<Alert variant="danger" title="Action Failed">
							Unable to process payment. Please verify your billing details.
						</Alert>

						{showAlert ? (
							<Alert
								variant="secondary"
								title="Dismissible Alert"
								onClose={() => setShowAlert(false)}
							>
								Click the close icon to dismiss this message.
							</Alert>
						) : (
							<Button size="sm" variant="outline" onPress={() => setShowAlert(true)}>
								Restore Dismissed Alert
							</Button>
						)}
					</div>
				</section>

				{/* 5. Avatar Component */}
				<section className="space-y-6 rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<div>
						<h2 className="font-display text-xl font-bold text-default">
							5. Avatar Component
						</h2>
						<p className="text-sm text-secondary">
							User profile picture with automatic fallback to user initials when no
							image is provided or if the URL fails.
						</p>
					</div>

					<div className="flex flex-wrap items-center gap-6 rounded-lg bg-surface p-4">
						<div className="flex flex-col items-center gap-1">
							<Avatar
								src="https://images.unsplash.com/photo-1534528741775-53994a69daeb"
								name="Sarah Connor"
								size="lg"
							/>
							<span className="text-xs text-tertiary">Image (lg)</span>
						</div>

						<div className="flex flex-col items-center gap-1">
							<Avatar name="Mohamed Ait Youssef" size="lg" />
							<span className="text-xs text-tertiary">Initials "MA"</span>
						</div>

						<div className="flex flex-col items-center gap-1">
							<Avatar name="Alex" size="md" variant="secondary" />
							<span className="text-xs text-tertiary">Secondary (md)</span>
						</div>

						<div className="flex flex-col items-center gap-1">
							<Avatar size="sm" />
							<span className="text-xs text-tertiary">Fallback "?" (sm)</span>
						</div>
					</div>
				</section>

				{/* 6. Form System */}
				<section className="space-y-6 rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<div>
						<h2 className="font-display text-xl font-bold text-default">
							6. Form Suite (TextField, Input, TextArea)
						</h2>
						<p className="text-sm text-secondary">
							Simple, predictable form controls without hidden context or confusing ID
							linking.
						</p>
					</div>

					<div className="grid gap-6 md:grid-cols-2">
						{/* Interactive Form */}
						<div className="space-y-4 rounded-lg bg-surface p-5">
							<h3 className="text-xs font-semibold uppercase tracking-wider text-tertiary">
								Live Interactive Form
							</h3>

							<TextField isRequired className="flex flex-col gap-1.5">
								<Label className="text-sm font-medium text-default">
									Full Name
								</Label>
								<Input
									placeholder="e.g. John Doe"
									value={formData.name}
									onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
										setFormData({ ...formData, name: e.target.value })
									}
								/>
								<Description className="text-xs text-secondary">
									Enter your legal name
								</Description>
							</TextField>

							<TextField
								isRequired
								isInvalid={formError}
								className="flex flex-col gap-1.5"
							>
								<Label className="text-sm font-medium text-default">
									Email Address
								</Label>
								<Input
									type="email"
									placeholder="john@example.com"
									value={formData.email}
									onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
										setFormData({ ...formData, email: e.target.value })
									}
								/>
								{formError && (
									<FieldError className="text-xs text-danger">
										Please enter a valid email address
									</FieldError>
								)}
							</TextField>

							<TextField className="flex flex-col gap-1.5">
								<Label className="text-sm font-medium text-default">
									Bio / Note
								</Label>
								<TextArea
									placeholder="Tell us a little about yourself..."
									value={formData.bio}
									onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
										setFormData({ ...formData, bio: e.target.value })
									}
								/>
								<Description className="text-xs text-secondary">
									Max 250 characters
								</Description>
							</TextField>

							<div className="flex items-center gap-3 pt-2">
								<Button
									variant={formError ? "outline" : "danger"}
									size="sm"
									onPress={() => setFormError((prev) => !prev)}
								>
									{formError ? "Clear Error State" : "Simulate Error State"}
								</Button>
							</div>
						</div>

						{/* Form Control Specs Table */}
						<div className="space-y-4">
							<h3 className="text-xs font-semibold uppercase tracking-wider text-tertiary">
								Form Components Guide
							</h3>

							<div className="space-y-3 text-xs">
								<div className="rounded-lg border-thin border-default p-3">
									<h4 className="font-semibold text-default">
										&lt;TextField&gt;
									</h4>
									<p className="mt-1 text-secondary">
										Layout wrapper providing{" "}
										<code className="font-mono">label</code>, required{" "}
										<span className="text-danger">*</span>,{" "}
										<code className="font-mono">description</code>, and{" "}
										<code className="font-mono">fieldError</code> message.
									</p>
								</div>

								<div className="rounded-lg border-thin border-default p-3">
									<h4 className="font-semibold text-default">&lt;Input&gt;</h4>
									<p className="mt-1 text-secondary">
										Custom styled input supporting{" "}
										<code className="font-mono">fullWidth</code> and{" "}
										<code className="font-mono">variant</code>.
									</p>
								</div>

								<div className="rounded-lg border-thin border-default p-3">
									<h4 className="font-semibold text-default">&lt;TextArea&gt;</h4>
									<p className="mt-1 text-secondary">
										Multiline resizable textarea sharing the same borders and
										focus ring as Input.
									</p>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* 7. Modal Component */}
				<section className="space-y-6 rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<div>
						<h2 className="font-display text-xl font-bold text-default">
							7. Modal Component
						</h2>
						<p className="text-sm text-secondary">
							Portal-based dialog with backdrop blur, escape key listener, and
							compound subcomponents.
						</p>
					</div>

					<div className="rounded-lg bg-surface p-4">
						<Button variant="primary" onPress={() => setIsModalOpen(true)}>
							Open Demo Modal
						</Button>

						<Modal isOpen={isModalOpen} onOpenChange={setIsModalOpen}>
							<Modal.Backdrop>
								<Modal.Container size="md">
									<Modal.Dialog>
										<Modal.Header>
											<div className="flex items-center gap-2">
												<LuCalendar className="size-icon-md text-icon-primary" />
												<h3 className="font-display text-lg font-semibold text-default">
													Event Details Dialog
												</h3>
											</div>
										</Modal.Header>

										<Modal.Body>
											<p className="text-sm text-secondary leading-relaxed">
												This is a demo of the compound Modal component. It
												features Escape key closing, backdrop dismissal, and
												semantic design tokens.
											</p>
										</Modal.Body>

										<Modal.Footer className="flex justify-end gap-2 p-2">
											<Button
												variant="outline"
												onPress={() => setIsModalOpen(false)}
											>
												Cancel
											</Button>
											<Button
												variant="primary"
												onPress={() => setIsModalOpen(false)}
											>
												Confirm
											</Button>
										</Modal.Footer>
									</Modal.Dialog>
								</Modal.Container>
							</Modal.Backdrop>
						</Modal>
					</div>
				</section>
			</div>
		</div>
	);
};

export default DesignSystemPreview;
