"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const HeroDesktop = () => {
	return (
		<div className="min-h-screen bg-background">
			{/* Top Nav */}
			<header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
				<div className="flex items-center gap-3">
					<span className="text-2xl font-extrabold tracking-tight">CAF</span>
					<span className="text-sm text-muted-foreground">AI Stylist</span>
				</div>
				<nav className="hidden items-center gap-8 md:flex">
					<Link
						href="#"
						className="text-sm text-foreground hover:opacity-80"
					>
						Why CAF
					</Link>
					<Link
						href="#"
						className="text-sm text-foreground hover:opacity-80"
					>
						StyleIt
					</Link>
					<Link
						href="#"
						className="text-sm text-foreground hover:opacity-80"
					>
						Features
					</Link>
					<Link
						href="#"
						className="text-sm text-foreground hover:opacity-80"
					>
						Blog
					</Link>
				</nav>
				<div className="flex items-center gap-3">
					<Button
						variant="ghost"
						className="px-4"
					>
						Login
					</Button>
					<Button className="px-5">Try CAF Now</Button>
				</div>
			</header>

			{/* Hero */}
			<div className="relative w-full overflow-hidden rounded-b-[56px]">
				{/* bottom-left soft gradient background */}
				<div className="pointer-events-none absolute inset-0 bg-hero-blob" />
				<section className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-6 pb-16 pt-6 md:grid-cols-2 md:gap-6 md:pb-24 md:pt-10">
					{/* Left copy */}
					<div className="relative z-10 space-y-6">
						<h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
							Get AI-Picked Outfits
							<br />
							Tailored <span className="text-secondary">To You</span>
						</h1>
						<p className="max-w-xl text-base text-muted-foreground md:text-lg">
							Discover AI-personalized outfit recommendations tailored to your body type, budget, and the event you&apos;re dressing for.
						</p>
						<div className="flex flex-wrap gap-4">
							<Button className="rounded-full px-6 py-5 text-sm">Start Style Quiz</Button>
							<Button
								variant="outline"
								className="rounded-full px-6 py-5 text-sm"
							>
								Upload Item
							</Button>
						</div>
					</div>

					{/* Right phone mock (cropped at page edge) */}
					<div className="relative flex h-[520px] items-center justify-end md:h-[600px]">
						{/* soft gradient blob */}
						<div
							className="pointer-events-none absolute left-[60%] top-1/2 z-0 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-[48px] blur-0 md:h-[820px] md:w-[820px] lg:h-[1100px] lg:w-[1100px]"
							style={{
								background:
									"radial-gradient(50% 50% at 60% 50%, color-mix(in oklch, var(--color-secondary) 48%, transparent) 0%, transparent 72%), " +
									"radial-gradient(48% 48% at 36% 64%, color-mix(in oklch, var(--color-accent) 32%, transparent) 0%, transparent 62%)",
							}}
						/>
						<Image
							src="/assets/Hero.png"
							alt="Phone showing outfits"
							priority
							className="relative z-10 h-auto w-[320px] translate-x-6 md:w-[360px] lg:w-[1450px] lg:translate-y-32  lg:translate-x-44"
							width={720}
							height={1280}
						/>
					</div>
				</section>
			</div>
		</div>
	);
};

const Page = () => {
	return (
		<div>
			<HeroDesktop />
			{/* How CAF Works */}
			<section className="mx-auto w-full max-w-6xl px-6 py-20">
				<div className="text-center">
					<h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">How CAF Works</h2>
					<p className="mt-3 text-muted-foreground">Get styled in 3 simple steps</p>
				</div>
				<div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
					{/* Card 1 */}
					<div className="rounded-2xl border bg-card p-8 shadow-sm">
						<div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-[radial-gradient(100%_100%_at_50%_0%,theme(colors.secondary)/25%,transparent_70%)]">
							<Image
								src="/assets/icons/1.png"
								alt="Quiz icon"
								width={48}
								height={48}
								className="h-12 w-12 object-contain"
							/>
						</div>
						<h3 className="text-xl font-semibold">Answer Style Quiz</h3>
						<p className="mt-2 text-sm text-muted-foreground">Share your body type, skin tone, budget &amp; occasion preferences</p>
					</div>
					{/* Card 2 */}
					<div className="rounded-2xl border bg-card p-8 shadow-sm">
						<div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-[radial-gradient(100%_100%_at_50%_0%,theme(colors.secondary)/25%,transparent_70%)]">
							<Image
								src="/assets/icons/2.png"
								alt="Magic icon"
								width={48}
								height={48}
								className="h-12 w-12 object-contain"
							/>
						</div>
						<h3 className="text-xl font-semibold">Let AI Do the Magic</h3>
						<p className="mt-2 text-sm text-muted-foreground">Our AI analyzes your preferences and finds perfect matches</p>
					</div>
					{/* Card 3 */}
					<div className="rounded-2xl border bg-card p-8 shadow-sm">
						<div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-[radial-gradient(100%_100%_at_50%_0%,theme(colors.secondary)/25%,transparent_70%)]">
							<Image
								src="/assets/icons/3.png"
								alt="Outfits icon"
								width={48}
								height={48}
								className="h-12 w-12 object-contain"
							/>
						</div>
						<h3 className="text-xl font-semibold">Get Your Outfits</h3>
						<p className="mt-2 text-sm text-muted-foreground">Receive personalized outfit suggestions with shopping links</p>
					</div>
				</div>
			</section>

			{/* Visualize Before You Buy */}
			<section className="relative mx-auto w-full max-w-6xl px-6 py-24">
				<div className="text-center">
					<h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">Visualize Before You Buy</h2>
					<p className="mt-3 text-sm text-muted-foreground md:text-base">
						Explore how each outfit fits you virtually. Our AR Try-On feature lets you preview how clothes look on your body in real time.
					</p>
				</div>

				{/* Stage */}
				<div className="relative mx-auto mt-12 grid w-full place-items-center">
					{/* Surrounding product cards (placeholders) */}
					<div className="absolute -left-6 top-12 hidden rotate-[-12deg] md:block">
						<div className="relative h-48 w-40 overflow-hidden rounded-2xl border bg-card p-0 shadow-md">
							<button
								type="button"
								className="group absolute right-2 top-2 flex h-7 w-7 items-center justify-center"
								onClick={(e) => e.currentTarget.classList.toggle("is-liked")}
								aria-label="Like"
							>
								<svg
									viewBox="0 0 24 24"
									className="h-4 w-4 text-red-500 transition-transform duration-300 group-[.is-liked]:scale-125"
									aria-hidden="true"
								>
									<path
										d="M16.5 3.5c-1.74 0-3.41 1.01-4.16 2.5-.75-1.49-2.42-2.5-4.16-2.5C5 3.5 3 5.5 3 8c0 3.78 3.4 6.86 8.55 11.53L12 20.35l.45-.42C17.6 14.86 21 11.78 21 8c0-2.5-2-4.5-4.5-4.5Z"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.8"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M16.5 3.5c-1.74 0-3.41 1.01-4.16 2.5-.75-1.49-2.42-2.5-4.16-2.5C5 3.5 3 5.5 3 8c0 3.78 3.4 6.86 8.55 11.53L12 20.35l.45-.42C17.6 14.86 21 11.78 21 8c0-2.5-2-4.5-4.5-4.5Z"
										className="fill-red-500 opacity-0 transition-opacity duration-300 group-[.is-liked]:opacity-100"
									/>
								</svg>
							</button>
							<Image
								src="/assets/ui/shirt.png"
								alt="Shirt"
								width={160}
								height={192}
								className="h-full w-full object-cover"
							/>
						</div>
					</div>
					<div className="absolute left-0 bottom-8 hidden rotate-[-8deg] md:block">
						<div className="relative h-48 w-40 overflow-hidden rounded-2xl border bg-card p-0 shadow-md">
							<button
								type="button"
								className="group absolute right-2 top-2 flex h-7 w-7 items-center justify-center"
								onClick={(e) => e.currentTarget.classList.toggle("is-liked")}
								aria-label="Like"
							>
								<svg
									viewBox="0 0 24 24"
									className="h-4 w-4 text-red-500 transition-transform duration-300 group-[.is-liked]:scale-125"
									aria-hidden="true"
								>
									<path
										d="M16.5 3.5c-1.74 0-3.41 1.01-4.16 2.5-.75-1.49-2.42-2.5-4.16-2.5C5 3.5 3 5.5 3 8c0 3.78 3.4 6.86 8.55 11.53L12 20.35l.45-.42C17.6 14.86 21 11.78 21 8c0-2.5-2-4.5-4.5-4.5Z"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.8"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M16.5 3.5c-1.74 0-3.41 1.01-4.16 2.5-.75-1.49-2.42-2.5-4.16-2.5C5 3.5 3 5.5 3 8c0 3.78 3.4 6.86 8.55 11.53L12 20.35l.45-.42C17.6 14.86 21 11.78 21 8c0-2.5-2-4.5-4.5-4.5Z"
										className="fill-red-500 opacity-0 transition-opacity duration-300 group-[.is-liked]:opacity-100"
									/>
								</svg>
							</button>
							<Image
								src="/assets/ui/pant.png"
								alt="Pants"
								width={160}
								height={192}
								className="h-full w-full object-cover"
							/>
						</div>
					</div>
					<div className="absolute -right-6 top-10 hidden rotate-[12deg] md:block">
						<div className="relative h-48 w-40 overflow-hidden rounded-2xl border bg-card p-0 shadow-md">
							<button
								type="button"
								className="group absolute right-2 top-2 flex h-7 w-7 items-center justify-center"
								onClick={(e) => e.currentTarget.classList.toggle("is-liked")}
								aria-label="Like"
							>
								<svg
									viewBox="0 0 24 24"
									className="h-4 w-4 text-red-500 transition-transform duration-300 group-[.is-liked]:scale-125"
									aria-hidden="true"
								>
									<path
										d="M16.5 3.5c-1.74 0-3.41 1.01-4.16 2.5-.75-1.49-2.42-2.5-4.16-2.5C5 3.5 3 5.5 3 8c0 3.78 3.4 6.86 8.55 11.53L12 20.35l.45-.42C17.6 14.86 21 11.78 21 8c0-2.5-2-4.5-4.5-4.5Z"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.8"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M16.5 3.5c-1.74 0-3.41 1.01-4.16 2.5-.75-1.49-2.42-2.5-4.16-2.5C5 3.5 3 5.5 3 8c0 3.78 3.4 6.86 8.55 11.53L12 20.35l.45-.42C17.6 14.86 21 11.78 21 8c0-2.5-2-4.5-4.5-4.5Z"
										className="fill-red-500 opacity-0 transition-opacity duration-300 group-[.is-liked]:opacity-100"
									/>
								</svg>
							</button>
							<Image
								src="/assets/ui/shoes.png"
								alt="Shoes"
								width={160}
								height={192}
								className="h-full w-full object-cover"
							/>
						</div>
					</div>
					<div className="absolute right-0 bottom-6 hidden rotate-[8deg] md:block">
						<div className="relative h-48 w-40 overflow-hidden rounded-2xl border bg-card p-0 shadow-md">
							<button
								type="button"
								className="group absolute right-2 top-2 flex h-7 w-7 items-center justify-center"
								onClick={(e) => e.currentTarget.classList.toggle("is-liked")}
								aria-label="Like"
							>
								<svg
									viewBox="0 0 24 24"
									className="h-4 w-4 text-red-500 transition-transform duration-300 group-[.is-liked]:scale-125"
									aria-hidden="true"
								>
									<path
										d="M16.5 3.5c-1.74 0-3.41 1.01-4.16 2.5-.75-1.49-2.42-2.5-4.16-2.5C5 3.5 3 5.5 3 8c0 3.78 3.4 6.86 8.55 11.53L12 20.35l.45-.42C17.6 14.86 21 11.78 21 8c0-2.5-2-4.5-4.5-4.5Z"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.8"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M16.5 3.5c-1.74 0-3.41 1.01-4.16 2.5-.75-1.49-2.42-2.5-4.16-2.5C5 3.5 3 5.5 3 8c0 3.78 3.4 6.86 8.55 11.53L12 20.35l.45-.42C17.6 14.86 21 11.78 21 8c0-2.5-2-4.5-4.5-4.5Z"
										className="fill-red-500 opacity-0 transition-opacity duration-300 group-[.is-liked]:opacity-100"
									/>
								</svg>
							</button>
							<Image
								src="/assets/ui/watch.png"
								alt="Watch"
								width={160}
								height={192}
								className="h-full w-full object-cover"
							/>
						</div>
					</div>

					{/* Central try-on frame */}
					<div className="relative w-full max-w-[520px] rounded-[28px] border bg-card p-4 shadow-lg ring-1 ring-secondary/30">
						<div className="mb-3 flex items-center justify-between">
							<button className="inline-flex h-8 w-8 items-center justify-center rounded-full border text-sm">−</button>
							<span className="text-sm font-medium">Try-On Room</span>
							<button className="inline-flex h-8 w-8 items-center justify-center rounded-full border text-sm">🛒</button>
						</div>
						<div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted/40">
							<Image
								src="/assets/ui/guy.png"
								alt="Model"
								width={520}
								height={650}
								className="h-full w-full object-cover"
							/>
						</div>
						{/* Category pills */}
						<div className="mx-auto mt-4 flex w-full flex-wrap items-center justify-center gap-2">
							{["All", "Shirts", "T-Shirts", "Jackets", "Trousers"].map((label) => (
								<button
									key={label}
									className="rounded-full border px-3 py-1 text-xs text-foreground/80 transition-colors hover:bg-muted"
								>
									{label}
								</button>
							))}
						</div>
					</div>
				</div>

				{/* CTA area */}
				<div className="mt-10 text-center">
					<p className="text-sm text-muted-foreground">Upload or Select Your Outfit</p>
					<div className="mx-auto mt-3 flex w-max items-center gap-2">
						<span className="h-1.5 w-1.5 rounded-full bg-foreground/30" />
						<span className="h-1.5 w-1.5 rounded-full bg-foreground/30" />
						<span className="h-1.5 w-1.5 rounded-full bg-foreground/30" />
						<span className="h-1.5 w-1.5 rounded-full bg-foreground/30" />
					</div>
					<div className="mt-6">
						<Button className="rounded-full px-6 py-5 text-sm">Try Outfit in AR</Button>
					</div>
				</div>
			</section>
		</div>
	);
};

export default Page;
