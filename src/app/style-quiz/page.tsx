"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import gsap from "gsap";

type BasicProfile = {
	fullName: string;
	email: string;
};

type Appearance = {
	heightCm: string;
	bodyType: string;
};

type StylePrefs = {
	favoriteColors: string;
	preferredFit: string;
};

type FormData = {
	basic: BasicProfile;
	appearance: Appearance;
	style: StylePrefs;
};

const initialData: FormData = {
	basic: { fullName: "", email: "" },
	appearance: { heightCm: "", bodyType: "" },
	style: { favoriteColors: "", preferredFit: "" },
};

const steps = [
	{ key: "basic", label: "Basic Profile" },
	{ key: "appearance", label: "Your Appearance" },
	{ key: "style", label: "Style Preferences" },
] as const;

type StepKey = (typeof steps)[number]["key"];

function isBasicDone(basic: BasicProfile) {
	return basic.fullName.trim().length > 0 && basic.email.trim().length > 4;
}

function isAppearanceDone(appearance: Appearance) {
	return appearance.heightCm.trim().length > 0 && appearance.bodyType.trim().length > 0;
}

function isStyleDone(style: StylePrefs) {
	return style.favoriteColors.trim().length > 0 && style.preferredFit.trim().length > 0;
}

const StyleQuizPage = () => {
	const [currentStepIndex, setCurrentStepIndex] = useState(0);
	const [data, setData] = useState<FormData>(initialData);
	const stepRefs = useRef<HTMLDivElement[]>([]);

	const completed: Record<StepKey, boolean> = useMemo(
		() => ({
			basic: isBasicDone(data.basic),
			appearance: isAppearanceDone(data.appearance),
			style: isStyleDone(data.style),
		}),
		[data],
	);

	const currentKey = steps[currentStepIndex].key;

	function next() {
		setCurrentStepIndex((idx) => Math.min(idx + 1, steps.length - 1));
	}

	function back() {
		setCurrentStepIndex((idx) => Math.max(idx - 1, 0));
	}

	function update<K extends StepKey, T extends FormData[K]>(key: K, values: Partial<T>) {
		setData((prev) => ({
			...prev,
			[key]: { ...prev[key], ...values },
		}));
	}

	function StepBadge({ index, label, done, active }: { index: number; label: string; done: boolean; active: boolean }) {
		return (
			<div className="flex items-center gap-3">
				<motion.div
					className="relative rounded-full p-[2px]"
					style={{ background: "linear-gradient(135deg,#ec4899,#8b5cf6)" }}
					animate={{ scale: active ? 1.05 : 1, boxShadow: active ? "0 0 0 4px rgba(236,72,153,0.08)" : "0 0 0 0 rgba(0,0,0,0)" }}
					transition={{ type: "spring", stiffness: 300, damping: 20 }}
				>
					<div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white">
						{done ? (
							<Image
								src="/assets/icons/tick.png"
								alt="completed"
								fill
								sizes="48px"
								className="p-2 object-contain"
							/>
						) : (
							<span className={`text-sm ${active ? "text-indigo-600" : "text-neutral-500"}`}>{String(index).padStart(2, "0")}</span>
						)}
					</div>
				</motion.div>
				<span className={`text-sm ${active ? "font-medium text-neutral-900" : "text-neutral-500"}`}>{label}</span>
			</div>
		);
	}

	function Connector({ progress }: { progress: number }) {
		const baseColor = "#e5e7eb"; // neutral-200
		const ref = useRef<HTMLDivElement | null>(null);
		useEffect(() => {
			if (!ref.current) return;
			gsap.to(ref.current, { opacity: progress > 0 ? 1 : 0.6, duration: 0.3 });
		}, [progress]);
		return (
			<div className="mx-4 hidden h-0.5 flex-1 sm:block">
				<div
					className="h-full w-full"
					style={{
						backgroundImage: `repeating-linear-gradient(90deg, ${baseColor} 0 8px, transparent 8px 16px)`,
					}}
				/>
				<motion.div
					ref={ref}
					className="-mt-0.5 h-0.5"
					style={{ background: "linear-gradient(90deg,#ec4899,#8b5cf6)" }}
					initial={false}
					animate={{ width: `${progress}%` }}
					transition={{ duration: 0.6, ease: "easeInOut" }}
				/>
			</div>
		);
	}

	useEffect(() => {
		const el = stepRefs.current[currentStepIndex];
		if (!el) return;
		gsap.fromTo(el, { scale: 0.98 }, { scale: 1, duration: 0.4, ease: "power2.out" });
	}, [currentStepIndex]);

	return (
		<div className="mx-auto max-w-4xl px-4 py-10">
			<div className="mb-8 flex items-center justify-between">
				{steps.map((s, i) => {
					const connectorProgress = i === 0 ? (currentStepIndex > 0 ? 100 : completed.basic ? 100 : 0) : i === 1 ? (currentStepIndex > 1 ? 100 : completed.appearance ? 100 : 0) : 0;
					return (
						<div
							key={s.key}
							className="flex flex-1 items-center"
							ref={(node) => {
								if (node) stepRefs.current[i] = node;
							}}
						>
							<StepBadge
								index={i + 1}
								label={s.label}
								done={completed[s.key]}
								active={i === currentStepIndex}
							/>
							{i < steps.length - 1 && <Connector progress={connectorProgress} />}
						</div>
					);
				})}
			</div>

			<Card>
				<CardHeader>
					<CardTitle>
						{currentKey === "basic" && "Help us visualize you better"}
						{currentKey === "appearance" && "Tell us about your appearance"}
						{currentKey === "style" && "Share your style preferences"}
					</CardTitle>
				</CardHeader>
				<CardContent>
					{currentKey === "basic" && (
						<div className="grid gap-4 sm:grid-cols-2">
							<div>
								<label className="mb-1 block text-sm text-neutral-600">Full Name</label>
								<Input
									placeholder="e.g. Ada Lovelace"
									value={data.basic.fullName}
									onChange={(e) => update("basic", { fullName: e.target.value })}
								/>
							</div>
							<div>
								<label className="mb-1 block text-sm text-neutral-600">Email</label>
								<Input
									type="email"
									placeholder="ada@caf.ai"
									value={data.basic.email}
									onChange={(e) => update("basic", { email: e.target.value })}
								/>
							</div>
						</div>
					)}

					{currentKey === "appearance" && (
						<div className="grid gap-4 sm:grid-cols-2">
							<div>
								<label className="mb-1 block text-sm text-neutral-600">Height (cm)</label>
								<Input
									inputMode="numeric"
									placeholder="e.g. 172"
									value={data.appearance.heightCm}
									onChange={(e) => update("appearance", { heightCm: e.target.value })}
								/>
							</div>
							<div>
								<label className="mb-1 block text-sm text-neutral-600">Body Type</label>
								<Input
									placeholder="e.g. Athletic"
									value={data.appearance.bodyType}
									onChange={(e) => update("appearance", { bodyType: e.target.value })}
								/>
							</div>
						</div>
					)}

					{currentKey === "style" && (
						<div className="grid gap-4 sm:grid-cols-2">
							<div>
								<label className="mb-1 block text-sm text-neutral-600">Favorite Colors</label>
								<Input
									placeholder="e.g. Navy, Olive"
									value={data.style.favoriteColors}
									onChange={(e) => update("style", { favoriteColors: e.target.value })}
								/>
							</div>
							<div>
								<label className="mb-1 block text-sm text-neutral-600">Preferred Fit</label>
								<Input
									placeholder="e.g. Regular / Slim"
									value={data.style.preferredFit}
									onChange={(e) => update("style", { preferredFit: e.target.value })}
								/>
							</div>
						</div>
					)}

					<div className="mt-8 flex items-center justify-between">
						<Button
							variant="secondary"
							onClick={back}
							disabled={currentStepIndex === 0}
						>
							Back
						</Button>
						{currentStepIndex < steps.length - 1 ? (
							<Button
								onClick={next}
								disabled={!completed[currentKey]}
							>
								Next
							</Button>
						) : (
							<Button
								asChild
								disabled={!completed.basic || !completed.appearance || !completed.style}
							>
								<Link href="/theme">Finish</Link>
							</Button>
						)}
					</div>
				</CardContent>
			</Card>
		</div>
	);
};

export default StyleQuizPage;
