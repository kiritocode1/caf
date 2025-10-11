"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ThumbsUp, ThumbsDown, Sparkles, RefreshCw } from "lucide-react";
import { gsap } from "gsap";

interface Outfit {
	id: number;
	title: string;
	subtitle: string;
	budget: string;
	brand: string;
}

const outfitData: Outfit[] = [
	{ id: 1, title: "Linen Office Set", subtitle: "Tailored perfection meets pastels", budget: "₹4,500", brand: "FabIndia" },
	{ id: 2, title: "Classic Blazer Combo", subtitle: "Professional elegance redefined", budget: "₹6,200", brand: "Van Heusen" },
	{ id: 3, title: "Minimalist Workwear", subtitle: "Clean lines, maximum impact", budget: "₹3,800", brand: "H&M" },
	{ id: 4, title: "Power Suit Set", subtitle: "Command attention effortlessly", budget: "₹8,900", brand: "Zara" },
	{ id: 5, title: "Casual Friday Look", subtitle: "Smart casual done right", budget: "₹2,500", brand: "Uniqlo" },
	{ id: 6, title: "Executive Collection", subtitle: "Boardroom ready ensemble", budget: "₹7,500", brand: "Raymond" },
	{ id: 7, title: "Modern Professional", subtitle: "Contemporary office style", budget: "₹4,200", brand: "Myntra" },
	{ id: 8, title: "Chic Work Attire", subtitle: "Fashion meets function", budget: "₹5,600", brand: "Westside" },
];

const itemsPerPage = 8;
const totalPages = Math.ceil(outfitData.length / itemsPerPage);

export default function Recommendation() {
	const [currentPage, setCurrentPage] = useState(1);
	const containerRef = useRef<HTMLDivElement>(null);

	const startIndex = (currentPage - 1) * itemsPerPage;
	const endIndex = startIndex + itemsPerPage;
	const currentOutfits = outfitData.slice(startIndex, endIndex);

	const handlePageChange = (newPage: number) => {
		if (newPage < 1 || newPage > totalPages) return;

		if (containerRef.current) {
			gsap.to(containerRef.current, {
				opacity: 0,
				duration: 0.3,
				onComplete: () => {
					setCurrentPage(newPage);
					gsap.fromTo(containerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
				},
			});
		} else {
			setCurrentPage(newPage);
		}
	};

	return (
		<div className="min-h-screen bg-gray-50 relative">
			{/* Demo Background */}
			<div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
				<div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#d5c5ff,transparent)]"></div>
			</div>

			<div className="relative z-10">
				{/* Welcome Section */}
				<div className="pt-24 pb-12 text-center">
					<h1 className="text-5xl font-bold text-gray-800 mb-3">Welcome, Aditi!</h1>
					<p className="text-xl text-gray-600">Based on your profile, here are outfits for your workday.</p>
				</div>

				{/* Main Recommendation Card */}
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
					<div className="bg-white rounded-3xl shadow-xl p-12">
						{/* Card Header */}
						<div className="flex justify-between items-center mb-10">
							<h2 className="text-3xl font-bold text-gray-800">We generated best 10 outfits for you</h2>
							<div className="flex items-center gap-4">
								<div className="flex items-center gap-2 text-gray-600">
									<button
										onClick={() => handlePageChange(currentPage - 1)}
										disabled={currentPage === 1}
										className="p-2 hover:bg-gray-100 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
									>
										<ChevronLeft className="w-5 h-5" />
									</button>
									<span className="text-sm font-medium px-2">
										{currentPage} of {totalPages}
									</span>
									<button
										onClick={() => handlePageChange(currentPage + 1)}
										disabled={currentPage === totalPages}
										className="p-2 hover:bg-gray-100 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
									>
										<ChevronRight className="w-5 h-5" />
									</button>
								</div>
								<Button
									variant="outline"
									className="border-gray-300 hover:bg-gray-50"
								>
									<RefreshCw className="w-4 h-4 mr-2" />
									More suggestions
								</Button>
							</div>
						</div>

						{/* Office Looks Section */}
						<div className="mb-16">
							<h3 className="text-2xl font-semibold text-center text-gray-800 mb-10">Office Looks Curated for You</h3>
							<div
								ref={containerRef}
								className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
							>
								{currentOutfits.slice(0, 4).map((outfit) => (
									<OutfitCard
										key={outfit.id}
										outfit={outfit}
									/>
								))}
							</div>
						</div>

						{/* Trending Styles Section */}
						<div>
							<h3 className="text-2xl font-semibold text-center text-gray-800 mb-10">Trending Workwear Styles</h3>
							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
								{currentOutfits.slice(4, 8).map((outfit) => (
									<OutfitCard
										key={outfit.id}
										outfit={outfit}
									/>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

function OutfitCard({ outfit }: { outfit: Outfit }) {
	return (
		<div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 relative hover:shadow-lg transition-all duration-300">
			{/* Like/Dislike Buttons */}
			<div className="absolute top-2 right-2 flex gap-1 z-10">
				<button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors bg-white/80 backdrop-blur-sm">
					<ThumbsUp className="w-3.5 h-3.5 text-gray-500" />
				</button>
				<button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors bg-white/80 backdrop-blur-sm">
					<ThumbsDown className="w-3.5 h-3.5 text-gray-500" />
				</button>
			</div>

			{/* Product Images */}
			<div className="relative h-44 mb-5 bg-gray-50 rounded-lg overflow-hidden">
				<img
					src="/rec/skirt.png"
					alt="Skirt"
					className="absolute left-3 top-3 w-16 h-20 object-cover rounded"
				/>
				<img
					src="/rec/dress.png"
					alt="Blouse"
					className="absolute right-3 top-2 w-18 h-24 object-cover rounded"
				/>
				<img
					src="/rec/bag.png"
					alt="Bag"
					className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-10 h-10 object-cover rounded"
				/>
			</div>

			{/* Content */}
			<div className="space-y-2 mb-5">
				<h3 className="font-semibold text-gray-800 text-sm leading-tight">
					{outfit.title} - {outfit.brand}
				</h3>
				<p className="text-gray-500 text-xs leading-tight">{outfit.subtitle}</p>
				<p className="text-gray-500 text-xs">Budget: {outfit.budget}</p>
			</div>

			{/* Action Buttons */}
			<div className="flex gap-2">
				<Button
					variant="outline"
					size="sm"
					className="flex-1 text-xs h-9 border-gray-300 hover:bg-gray-50"
				>
					<Sparkles className="w-3 h-3 mr-1" />
					Try It On
				</Button>
				<Button
					size="sm"
					className="flex-1 text-xs h-9 bg-gray-800 hover:bg-gray-900"
				>
					View Items
				</Button>
			</div>
		</div>
	);
}
