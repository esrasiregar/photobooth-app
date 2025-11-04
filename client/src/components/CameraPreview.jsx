import Webcam from "react-webcam";
import photoLayouts from "../config/photoLayouts";

export default function CameraPreview({
	webcamRef,
	filter,
	layout, // key layout, misal "grid4"
	capturedImages = [],
	activeIndex = 0,
	isCapturing = false,
}) {
	const config = photoLayouts[layout] || photoLayouts.single;

	const { cols, rows, photoWidth, photoHeight, gap } = config;
	const totalWidth = (cols * photoWidth) / 2; // biar proporsional di UI preview
	const totalHeight = (rows * photoHeight) / 2;

	const filterStyles = {
		none: "none",
		grayscale: "grayscale(100%)",
		sepia: "sepia(100%)",
		blur: "blur(3px)",
	};

	const showAllLive = !isCapturing;

	return (
		<div
			className="relative bg-black border-4 border-gray-700 rounded-2xl shadow-lg overflow-hidden mx-auto"
			style={{
				display: "grid",
				gridTemplateColumns: `repeat(${cols}, 1fr)`,
				gap: "4px",
				maxHeight: "80vh",
				aspectRatio: `${(cols * 5) / (rows * 4)}`, // total grid ratio tetap 5:4 per foto
				width: "auto",
			}}
		>
			{[...Array(cols * rows)].map((_, i) => {
				const captured = capturedImages[i];
				const isActive = i === activeIndex;
				const showWebcam =
					showAllLive || (!captured && (isActive || isCapturing));

				return (
					<div key={i} className="relative bg-black overflow-hidden">
						{showWebcam ? (
							<Webcam
								ref={isActive ? webcamRef : null}
								mirrored
								screenshotFormat="image/jpeg"
								videoConstraints={{
									facingMode: "user",
									width: 1000,
									height: 800, // 5:4 ratio
									aspectRatio: 1.25,
								}}
								style={{
									width: "100%",
									height: "auto", // jangan pakai height: 100% agar tidak dipaksa fit
									aspectRatio: "5 / 4", // pastikan proporsional
									objectFit: "cover",
									filter: filterStyles[filter],
									opacity: showAllLive
										? 1
										: isActive
										? 1
										: 0.8,
									transition: "opacity 0.3s ease",
								}}
							/>
						) : captured ? (
							<img
								src={captured}
								alt={`slot-${i}`}
								className="w-full h-full object-cover"
								style={{ filter: filterStyles[filter] }}
							/>
						) : (
							<div className="w-full h-full bg-black/60" />
						)}
						{cols * rows > 1 && (
							<div className="absolute inset-0 flex items-center justify-center">
								<span
									className={`text-white font-bold text-2xl drop-shadow-md ${
										isActive
											? "text-white"
											: "text-white/50"
									}`}
								>
									{i + 1}
								</span>
							</div>
						)}
					</div>
				);
			})}
		</div>
	);
}
