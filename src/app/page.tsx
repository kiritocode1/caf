"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const Page = () => {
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
									"radial-gradient(70% 70% at 50% 40%, color-mix(in oklch, var(--color-secondary) 48%, transparent) 0%, transparent 72%), " +
									"radial-gradient(48% 48% at 36% 64%, color-mix(in oklch, var(--color-accent) 32%, transparent) 0%, transparent 62%)",
							}}
						/>
						<Image
							src="/assets/Hero.png"
							alt="Phone showing outfits"
							priority
							className="relative z-10 h-auto w-[320px] translate-x-6 md:w-[360px] lg:w-[1450px] lg:translate-y-42  lg:translate-x-44"
							width={720}
							height={1280}
						/>
					</div>
				</section>
			</div>
		</div>
	);
};

export default Page;
