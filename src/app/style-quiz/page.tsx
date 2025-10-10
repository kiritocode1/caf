"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useImageUpload } from "@/components/hooks/use-image-upload";
import { Upload } from "lucide-react";
import { cn } from "@/lib/utils";

type BasicProfile = {
	gender: string;
	ageGroup: string;
	occupation: string;
};

type Appearance = {
	skinTone: string;
	bodyType: string;
	heightUnit: "inch" | "cm";
	heightFt: string;
	heightIn: string;
	heightCm: string;
	clothingSize: string;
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
	basic: { gender: "female", ageGroup: "", occupation: "" },
	appearance: { skinTone: "", bodyType: "", heightUnit: "cm", heightFt: "", heightIn: "", heightCm: "", clothingSize: "" },
	style: { favoriteColors: "", preferredFit: "" },
};

const steps = [
	{ key: "basic", label: "Tell Us about Yourself" },
	{ key: "appearance", label: "Your Appearance" },
	{ key: "style", label: "Style Preferences" },
] as const;

const ageGroups = ["<18", "18 - 25", "26 - 35", "36 - 45", "45+"];
const occupations = ["College Student", "Working Professional", "School Student", "Parent", "Other"];

const skinTones = [
	{ name: "Light Pale", value: "light-pale", color: "#F5D7C3" },
	{ name: "White Fair", value: "white-fair", color: "#E8B598" },
	{ name: "Olive", value: "olive", color: "#D4A574" },
	{ name: "Brown", value: "brown", color: "#B8845C" },
	{ name: "Olive Brown", value: "olive-brown", color: "#8B5A3C" },
	{ name: "Dark Brown", value: "dark-brown", color: "#5C3A2E" },
];

const bodyTypes = [
	{ name: "Rectangle", value: "rectangle", image: "/assets/body-shape/rectangle.png" },
	{ name: "Inverted", value: "inverted", image: "/assets/body-shape/inverted.png" },
	{ name: "Pear", value: "pear", image: "/assets/body-shape/pear.png" },
	{ name: "Apple", value: "apple", image: "/assets/body-shape/apple.png" },
	{ name: "Hourglass", value: "hourglass", image: "/assets/body-shape/hourglass.png" },
];

const clothingSizes = ["XS", "S", "M", "L", "XL", "XXL"];

type StepKey = (typeof steps)[number]["key"];

function isBasicDone(basic: BasicProfile) {
	return basic.gender.trim().length > 0 && basic.ageGroup.trim().length > 0 && basic.occupation.trim().length > 0;
}

function isAppearanceDone(appearance: Appearance) {
	const hasHeight = appearance.heightUnit === "cm" ? appearance.heightCm.trim().length > 0 : appearance.heightFt.trim().length > 0 && appearance.heightIn.trim().length > 0;
	return appearance.skinTone.trim().length > 0 && appearance.bodyType.trim().length > 0 && hasHeight && appearance.clothingSize.trim().length > 0;
}

function isStyleDone(style: StylePrefs) {
	return style.favoriteColors.trim().length > 0 && style.preferredFit.trim().length > 0;
}

const StyleQuizPage = () => {
	const [currentStepIndex, setCurrentStepIndex] = useState(0);
	const [data, setData] = useState<FormData>(initialData);
	const stepRefs = useRef<HTMLDivElement[]>([]);
	const [isDragging, setIsDragging] = useState(false);

	const { previewUrl, fileName, fileInputRef, handleThumbnailClick, handleFileChange, handleRemove } = useImageUpload({
		onUpload: (url) => console.log("Uploaded image URL:", url),
	});

	const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.stopPropagation();
	}, []);

	const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.stopPropagation();
		setIsDragging(true);
	}, []);

	const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.stopPropagation();
		setIsDragging(false);
	}, []);

	const handleDrop = useCallback(
		(e: React.DragEvent<HTMLDivElement>) => {
			e.preventDefault();
			e.stopPropagation();
			setIsDragging(false);

			const file = e.dataTransfer.files?.[0];
			if (file && file.type.startsWith("image/")) {
				const fakeEvent = {
					target: {
						files: [file],
					},
				} as unknown as React.ChangeEvent<HTMLInputElement>;
				handleFileChange(fakeEvent);
			}
		},
		[handleFileChange],
	);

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
						backgroundImage: `repeating-linear-gradient(90deg, #ec4899 0 8px, transparent 8px 16px)`,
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
					<CardTitle className="text-center text-2xl">
						{currentKey === "basic" && "Tell Us about Yourself"}
						{currentKey === "appearance" && "Tell us about your appearance"}
						{currentKey === "style" && "Share your style preferences"}
					</CardTitle>
				</CardHeader>
				<CardContent className="min-h-[700px] space-y-20 py-12">
					{currentKey === "basic" && (
						<>
							{/* Gender Selection */}
							<div className="space-y-8">
								<label className="block text-center text-base text-neutral-700">
									What&apos;s your gender? <span className="text-red-500">*</span>
								</label>
								<div className="flex justify-center gap-16">
									<button
										type="button"
										onClick={() => update("basic", { gender: "male" })}
										className="group flex flex-col items-center gap-3"
									>
										<div
											className={`relative h-40 w-40 overflow-hidden rounded-full transition-all ${
												data.basic.gender === "male" ? "ring-4 ring-cyan-400" : "ring-2 ring-transparent hover:ring-cyan-200"
											}`}
										>
											<Image
												src="/assets/gender/male.png"
												alt="Male"
												fill
												className="object-cover"
											/>
										</div>
										<div className="flex items-center gap-2">
											<span className="text-sm text-neutral-700">Male</span>
											<div className={`h-5 w-5 rounded-full border-2 ${data.basic.gender === "male" ? "border-cyan-400 bg-cyan-400" : "border-neutral-300"}`}>
												{data.basic.gender === "male" && (
													<div className="flex h-full w-full items-center justify-center">
														<div className="h-2 w-2 rounded-full bg-white" />
													</div>
												)}
											</div>
										</div>
									</button>

									<button
										type="button"
										onClick={() => update("basic", { gender: "female" })}
										className="group flex flex-col items-center gap-3"
									>
										<div
											className={`relative h-40 w-40 overflow-hidden rounded-full transition-all ${
												data.basic.gender === "female" ? "ring-4 ring-purple-500" : "ring-2 ring-transparent hover:ring-purple-200"
											}`}
										>
											<Image
												src="/assets/gender/female.png"
												alt="Female"
												fill
												className="object-cover"
											/>
										</div>
										<div className="flex items-center gap-2">
											<span className="text-sm text-neutral-700">Female</span>
											<div className={`h-5 w-5 rounded-full border-2 ${data.basic.gender === "female" ? "border-purple-500 bg-purple-500" : "border-neutral-300"}`}>
												{data.basic.gender === "female" && (
													<div className="flex h-full w-full items-center justify-center">
														<div className="h-2 w-2 rounded-full bg-white" />
													</div>
												)}
											</div>
										</div>
									</button>
								</div>
							</div>

							{/* Age Group Selection */}
							<div className="space-y-6">
								<label className="block text-center text-sm text-neutral-600">
									What&apos;s your age group? <span className="text-red-500">*</span>
								</label>
								<div className="flex flex-wrap justify-center gap-3">
									{ageGroups.map((age) => (
										<button
											key={age}
											type="button"
											onClick={() => update("basic", { ageGroup: age })}
											className={`rounded-full border-2 px-6 py-2 text-sm transition-all ${
												data.basic.ageGroup === age ? "border-purple-500 bg-purple-500 text-white" : "border-neutral-300 text-neutral-600 hover:border-purple-300"
											}`}
										>
											{age}
										</button>
									))}
								</div>
							</div>

							{/* Occupation Selection */}
							<div className="space-y-6">
								<label className="block text-center text-sm text-neutral-600">
									What best describes you? <span className="text-red-500">*</span>
								</label>
								<div className="flex flex-wrap justify-center gap-3">
									{occupations.map((occ) => (
										<button
											key={occ}
											type="button"
											onClick={() => update("basic", { occupation: occ })}
											className={`rounded-full border-2 px-6 py-2 text-sm transition-all ${
												data.basic.occupation === occ ? "border-purple-500 bg-purple-500 text-white" : "border-neutral-300 text-neutral-600 hover:border-purple-300"
											}`}
										>
											{occ}
										</button>
									))}
								</div>
							</div>
						</>
					)}

					{currentKey === "appearance" && (
						<>
							{/* Upload Photo for AI Scan */}
							<div className="space-y-6">
								<label className="block text-center text-lg font-medium text-neutral-800">A: Upload photo for AI scan</label>

								<Input
									type="file"
									accept="image/*"
									className="hidden"
									ref={fileInputRef}
									onChange={handleFileChange}
								/>

								{!previewUrl ? (
									<div
										onClick={handleThumbnailClick}
										onDragOver={handleDragOver}
										onDragEnter={handleDragEnter}
										onDragLeave={handleDragLeave}
										onDrop={handleDrop}
										className={cn(
											"mx-auto flex max-w-lg cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 p-12 transition-all hover:from-purple-100 hover:via-pink-100 hover:to-purple-100",
											isDragging ? "border-purple-400 from-purple-100 via-pink-100 to-purple-100" : "border-purple-300",
										)}
									>
										<div className="relative h-16 w-16">
											<Image
												src="/assets/upload.png"
												alt="Upload"
												fill
												className="object-contain"
											/>
										</div>
										<div className="text-center">
											<p className="text-base font-medium text-neutral-700">Drag and drop Image</p>
											<p className="mt-1 text-sm text-neutral-500">Images are not saved or accessible to us</p>
										</div>
										<Button
											variant="outline"
											className="mt-2 rounded-full border-2 border-neutral-300 px-6"
										>
											Upload Image
										</Button>
										<p className="text-xs text-neutral-400">
											Maximum File Size: <span className="font-medium">100 Mb</span>
										</p>
									</div>
								) : (
									<div className="mx-auto max-w-lg">
										<div className="group relative overflow-hidden rounded-2xl border-2 border-dashed border-purple-300 bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 p-4">
											<div className="relative h-64 overflow-hidden rounded-lg">
												<Image
													src={previewUrl}
													alt="Preview"
													fill
													className="object-cover"
													sizes="(max-width: 768px) 100vw, 512px"
												/>
											</div>
											<div className="mt-4 flex items-center justify-center gap-3">
												<Button
													size="sm"
													variant="secondary"
													onClick={handleThumbnailClick}
													className="flex items-center gap-2"
												>
													<Upload className="h-4 w-4" />
													Change
												</Button>
												<Button
													size="sm"
													variant="outline"
													onClick={handleRemove}
													className="flex items-center gap-2"
												>
													Remove
												</Button>
											</div>
											{fileName && <p className="mt-2 truncate text-center text-xs text-neutral-500">{fileName}</p>}
										</div>
										<Button className="mx-auto mt-4 flex rounded-full bg-neutral-900 px-8 hover:bg-neutral-800">Analyze</Button>
									</div>
								)}

								<div className="text-center">
									<p className="text-sm font-medium text-neutral-400">or</p>
								</div>
							</div>

							<div className="space-y-6">
								<label className="block text-center text-lg font-medium text-neutral-800">Enter manually</label>
							</div>

							{/* Skin Tone Selection */}
							<div className="space-y-8">
								<label className="block text-center text-base text-neutral-700">
									What&apos;s your skin tone? <span className="text-red-500">*</span>
								</label>
								<div className="flex justify-center">
									<div className="relative h-32 w-32 overflow-hidden rounded-full bg-gradient-to-br from-purple-100 to-pink-100">
										<Image
											src="/assets/gender/female.png"
											alt="Avatar"
											fill
											className="object-cover"
										/>
									</div>
								</div>
								<div className="flex flex-wrap justify-center gap-4">
									{skinTones.map((tone) => (
										<button
											key={tone.value}
											type="button"
											onClick={() => update("appearance", { skinTone: tone.value })}
											className="group flex flex-col items-center gap-2"
										>
											<div
												className={`relative h-14 w-14 rounded-full transition-all ${
													data.appearance.skinTone === tone.value ? "ring-4 ring-purple-500 ring-offset-2" : "ring-2 ring-neutral-200 hover:ring-purple-300"
												}`}
												style={{ backgroundColor: tone.color }}
											/>
											<span className="text-xs text-neutral-600">{tone.name}</span>
										</button>
									))}
								</div>
								<div className="mx-auto max-w-md">
									<input
										type="range"
										min="0"
										max="5"
										value={skinTones.findIndex((t) => t.value === data.appearance.skinTone)}
										onChange={(e) => update("appearance", { skinTone: skinTones[Number(e.target.value)]?.value || "" })}
										className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gradient-to-r from-[#F5D7C3] via-[#D4A574] to-[#5C3A2E]"
										style={{
											WebkitAppearance: "none",
										}}
									/>
								</div>
							</div>

							{/* Body Type Selection */}
							<div className="space-y-8">
								<label className="block text-center text-base text-neutral-700">
									What best describes your body type? <span className="text-red-500">*</span>
								</label>
								<div className="flex flex-wrap justify-center gap-4">
									{bodyTypes.map((type) => (
										<button
											key={type.value}
											type="button"
											onClick={() => update("appearance", { bodyType: type.value })}
											className="group relative flex flex-col items-center"
										>
											<div
												className={`relative h-44 w-32 overflow-hidden rounded-2xl border-2 bg-white transition-all ${
													data.appearance.bodyType === type.value ? "border-purple-500 shadow-lg" : "border-neutral-200 hover:border-purple-300"
												}`}
											>
												<div className="absolute right-2 top-2">
													<div
														className={`h-5 w-5 rounded-full border-2 ${
															data.appearance.bodyType === type.value ? "border-purple-500 bg-purple-500" : "border-neutral-300"
														}`}
													>
														{data.appearance.bodyType === type.value && (
															<div className="flex h-full w-full items-center justify-center">
																<div className="h-2 w-2 rounded-full bg-white" />
															</div>
														)}
													</div>
												</div>
												<div className="relative h-full w-full p-2">
													<Image
														src={type.image}
														alt={type.name}
														fill
														className="object-contain"
													/>
												</div>
											</div>
											<span className="mt-2 text-sm text-neutral-700">{type.name}</span>
										</button>
									))}
								</div>
								<div className="flex justify-end">
									<button
										type="button"
										className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-700"
									>
										<span>Prefer Not to Say</span>
										<div className="h-4 w-4 rounded-full border-2 border-neutral-300" />
									</button>
								</div>
							</div>

							{/* Height Input */}
							<div className="space-y-6">
								<label className="block text-center text-base text-neutral-700">
									What&apos;s your height? <span className="text-red-500">*</span>
								</label>
								<div className="flex justify-center gap-2">
									<button
										type="button"
										onClick={() => update("appearance", { heightUnit: "inch" })}
										className={`rounded-full px-6 py-2 text-sm transition-all ${
											data.appearance.heightUnit === "inch" ? "bg-purple-500 text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
										}`}
									>
										Inch
									</button>
									<button
										type="button"
										onClick={() => update("appearance", { heightUnit: "cm" })}
										className={`rounded-full px-6 py-2 text-sm transition-all ${
											data.appearance.heightUnit === "cm" ? "bg-purple-500 text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
										}`}
									>
										CM
									</button>
								</div>
								{data.appearance.heightUnit === "inch" ? (
									<div className="mx-auto grid max-w-md grid-cols-2 gap-4">
										<div>
											<Input
												inputMode="numeric"
												placeholder="Enter in Feet"
												value={data.appearance.heightFt}
												onChange={(e) => update("appearance", { heightFt: e.target.value })}
												className="text-right"
											/>
											<span className="mt-1 block text-center text-xs text-neutral-500">FT</span>
										</div>
										<div>
											<Input
												inputMode="numeric"
												placeholder="Enter in Inch"
												value={data.appearance.heightIn}
												onChange={(e) => update("appearance", { heightIn: e.target.value })}
												className="text-right"
											/>
											<span className="mt-1 block text-center text-xs text-neutral-500">IN</span>
										</div>
									</div>
								) : (
									<div className="mx-auto max-w-md">
										<Input
											inputMode="numeric"
											placeholder="Enter in CM"
											value={data.appearance.heightCm}
											onChange={(e) => update("appearance", { heightCm: e.target.value })}
											className="text-center"
										/>
									</div>
								)}
								<div className="flex justify-end">
									<button
										type="button"
										className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-700"
									>
										<span>Not Accurate</span>
										<div className="h-4 w-4 rounded-full border-2 border-neutral-300" />
									</button>
								</div>
							</div>

							{/* Clothing Size Selection */}
							<div className="space-y-6">
								<label className="block text-center text-base text-neutral-700">
									What&apos;s your usual clothing size? <span className="text-red-500">*</span>
								</label>
								<div className="mx-auto grid max-w-md grid-cols-3 gap-4">
									{clothingSizes.map((size) => (
										<button
											key={size}
											type="button"
											onClick={() => update("appearance", { clothingSize: size })}
											className="flex items-center justify-between rounded-lg border-2 px-4 py-3 transition-all hover:border-purple-300"
										>
											<span className="text-sm text-neutral-700">{size}</span>
											<div className={`h-5 w-5 rounded-full border-2 ${data.appearance.clothingSize === size ? "border-purple-500 bg-purple-500" : "border-neutral-300"}`}>
												{data.appearance.clothingSize === size && (
													<div className="flex h-full w-full items-center justify-center">
														<div className="h-2 w-2 rounded-full bg-white" />
													</div>
												)}
											</div>
										</button>
									))}
								</div>
							</div>
						</>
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
						{currentStepIndex === 0 ? (
							<Button
								variant="ghost"
								className="text-neutral-600"
							>
								Skip
							</Button>
						) : (
							<Button
								variant="secondary"
								onClick={back}
							>
								Back
							</Button>
						)}
						{currentStepIndex < steps.length - 1 ? (
							<Button
								onClick={next}
								disabled={!completed[currentKey]}
							>
								Continue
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
