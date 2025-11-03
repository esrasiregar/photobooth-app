import photoLayouts from "../config/photoLayouts.js";

export default function FrameSelector({ layout, onChange }) {
	return (
		<div className="flex gap-3 mt-3 flex-wrap justify-center">
			{Object.entries(photoLayouts).map(([key, conf]) => (
				<button
					key={key}
					onClick={() => onChange(key)}
					className={`px-4 py-1 rounded-lg text-sm font-semibold border ${
						layout === key
							? "bg-blue-600 border-blue-400"
							: "bg-gray-700 border-gray-600 hover:bg-gray-800"
					}`}
				>
					{conf.name}
				</button>
			))}
		</div>
	);
}
