export default function FilterButtons({ activeFilter, onChange }) {
	const filters = ["none", "grayscale", "sepia", "blur"];

	return (
		<div className="flex gap-3 mt-2">
			{filters.map((f) => (
				<button
					key={f}
					onClick={() => onChange(f)}
					className={`px-4 py-1 rounded-lg text-sm font-semibold border ${
						activeFilter === f
							? "bg-blue-600 border-blue-400"
							: "bg-gray-700 border-gray-600 hover:bg-gray-800"
					}`}
				>
					{f === "none"
						? "Normal"
						: f.charAt(0).toUpperCase() + f.slice(1)}
				</button>
			))}
		</div>
	);
}
