import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import CameraPreview from "../components/CameraPreview";
import FilterButtons from "../components/FilterButtons";
import UploadStatus from "../components/UploadStatus";
import FrameSelector from "../components/FrameSelector";
import { uploadPhotoToServer } from "../api/photoApi";
import photoLayouts from "../config/photoLayouts.js";

export default function CameraPage() {
	const webcamRef = useRef(null);
	const capturedRef = useRef([]); // sinkronisasi data antar state
	const navigate = useNavigate();

	const [image, setImage] = useState(null);
	const [capturedImages, setCapturedImages] = useState([]);
	const [filter, setFilter] = useState("none");
	const [layout, setLayout] = useState("single");
	const [uploadMessage, setUploadMessage] = useState("");
	const [isUploading, setIsUploading] = useState(false);

	const [countdown, setCountdown] = useState(0);
	const [isCapturing, setIsCapturing] = useState(false);
	const [activeIndex, setActiveIndex] = useState(0);
	const [flash, setFlash] = useState(false);

	const countMap = { single: 1, grid4: 4, strip6: 6 };

	const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

	// ================== START SEQUENCE ==================
	const startSequence = async () => {
		if (isCapturing) return;

		const total = countMap[layout];
		capturedRef.current = new Array(total).fill(null);
		setCapturedImages(capturedRef.current);
		setImage(null);
		setActiveIndex(0);
		setIsCapturing(true);

		for (let i = 0; i < total; i++) {
			// Countdown 3..1
			for (let t = 3; t >= 1; t--) {
				setCountdown(t);
				await sleep(1000);
			}
			setCountdown(0);

			// Flash effect
			setFlash(true);
			setTimeout(() => setFlash(false), 150);

			// Ambil foto
			const shot = await getSafeScreenshot();
			if (shot) await saveOne(i, shot);

			if (i < total - 1) {
				setActiveIndex(i + 1);
				await sleep(700); // jeda antar foto
			}
		}

		// Tunggu semua hasil lengkap sebelum compose
		await waitUntilAllCaptured(total);

		const finalFrame = await composeFrame(capturedRef.current, layout);
		setImage(finalFrame);
		setIsCapturing(false);
	};

	// ================== GET SCREENSHOT DENGAN RETRY ==================
	const getSafeScreenshot = async () => {
		let attempts = 0;
		while (attempts < 5) {
			const shot = webcamRef.current?.getScreenshot();
			if (shot) return shot;
			await sleep(100);
			attempts++;
		}
		return null;
	};

	// ================== TUNGGU SEMUA FOTO TERISI ==================
	const waitUntilAllCaptured = async (total, timeout = 3000) => {
		const start = Date.now();
		while (
			capturedRef.current.filter(Boolean).length < total &&
			Date.now() - start < timeout
		) {
			await sleep(100);
		}
	};

	// ================== SIMPAN SATU FOTO ==================
	const saveOne = async (index, screenshot) => {
		const filtered = await applyFilterToImage(screenshot);
		capturedRef.current[index] = filtered;
		setCapturedImages([...capturedRef.current]);
	};

	// ================== FILTER ==================
	const applyFilterToImage = (screenshot) =>
		new Promise((resolve) => {
			const img = new Image();
			img.src = screenshot;
			img.onload = () => {
				const canvas = document.createElement("canvas");
				canvas.width = img.width;
				canvas.height = img.height;
				const ctx = canvas.getContext("2d");

				const filterMap = {
					none: "none",
					grayscale: "grayscale(100%)",
					sepia: "sepia(100%)",
					blur: "blur(3px)",
				};

				ctx.filter = filterMap[filter];
				ctx.drawImage(img, 0, 0, img.width, img.height);
				resolve(canvas.toDataURL("image/jpeg", 0.95));
			};
		});

	// ================== COMPOSE FRAME ==================
	const composeFrame = async (images, layoutKey) => {
		const layout = photoLayouts[layoutKey];
		if (!layout) throw new Error(`Layout ${layoutKey} tidak ditemukan`);

		const { cols, rows, photoWidth, photoHeight, gap, margin, footer } =
			layout;

		// Dimensi dasar frame
		const totalWidth = cols * photoWidth + (cols - 1) * gap + margin * 2;
		const totalHeight =
			rows * photoHeight +
			(rows - 1) * gap +
			margin * 2 +
			(footer?.enabled ? 100 : 60);

		// ✅ Tambahkan area bingkai luar (putih tebal)
		const framePadding = 40;
		const canvas = document.createElement("canvas");
		const ctx = canvas.getContext("2d");

		canvas.width = totalWidth + framePadding * 2;
		canvas.height = totalHeight + framePadding * 2 + 40; // ruang ekstra bawah

		// Background frame (putih)
		ctx.fillStyle = "#ffffff";
		ctx.fillRect(0, 0, canvas.width, canvas.height);

		// Tambahkan border luar
		ctx.lineWidth = 10;
		ctx.strokeStyle = "#00ff88"; // warna hijau seperti contoh kamu
		ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);

		// Area isi foto (di tengah)
		const offsetX = framePadding;
		const offsetY = framePadding;

		// Gambar tiap foto
		await Promise.all(
			images.map(
				(src, i) =>
					new Promise((res) => {
						if (!src) return res();
						const img = new Image();
						img.src = src;
						img.onload = () => {
							const col = i % cols;
							const row = Math.floor(i / cols);
							const x =
								offsetX + margin + col * (photoWidth + gap);
							const y =
								offsetY + margin + row * (photoHeight + gap);

							ctx.shadowColor = "rgba(0,0,0,0.25)";
							ctx.shadowBlur = 8;
							ctx.drawImage(img, x, y, photoWidth, photoHeight);
							ctx.shadowBlur = 0;
							res();
						};
					})
			)
		);

		// Footer text (judul photobooth)
		// ctx.fillStyle = "#333";
		// ctx.font = "bold 36px Poppins, sans-serif";
		// ctx.textAlign = "center";
		// ctx.fillText(
		// 	footer?.text || "PhotoBooth Memories",
		// 	canvas.width / 2,
		// 	canvas.height - 25
		// );

		return canvas.toDataURL("image/jpeg", layout.quality || 0.95);
	};

	// ================== RESET & UPLOAD ==================
	const reset = () => {
		setImage(null);
		setCapturedImages([]);
		capturedRef.current = [];
		setUploadMessage("");
		setIsCapturing(false);
		setActiveIndex(0);
		setCountdown(0);
	};

	const saveToServer = async () => {
		if (!image) return;
		setIsUploading(true);
		try {
			const data = await uploadPhotoToServer(image);
			setUploadMessage(data.message);
		} catch {
			setUploadMessage("❌ Gagal mengupload foto ke server");
		} finally {
			setIsUploading(false);
		}
	};

	const filterStyles = {
		none: "none",
		grayscale: "grayscale(100%)",
		sepia: "sepia(100%)",
		blur: "blur(3px)",
	};

	// ================== UI ==================
	return (
		<div className="min-h-screen flex flex-col items-center justify-center px-4 relative bg-gray-900 text-white">
			<h1 className="text-3xl font-bold mb-6">📸 PhotoBooth Camera</h1>

			<button
				onClick={() => navigate("/gallery")}
				className="absolute top-4 right-4 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg text-sm"
			>
				📁 Lihat Galeri
			</button>

			{!image ? (
				<div className="relative flex flex-col items-center gap-4">
					<div className="relative">
						<CameraPreview
							webcamRef={webcamRef}
							filter={filter}
							layout={layout}
							capturedImages={capturedImages}
							activeIndex={activeIndex}
							isCapturing={isCapturing}
						/>

						{/* Countdown */}
						{countdown > 0 && (
							<div className="absolute inset-0 flex items-center justify-center">
								<div className="text-8xl font-bold text-white bg-black/50 px-10 py-6 rounded-full animate-pulse">
									{countdown}
								</div>
							</div>
						)}

						{/* Flash effect */}
						{flash && (
							<div className="absolute inset-0 bg-white opacity-80 animate-pulse rounded-2xl"></div>
						)}
					</div>

					<FilterButtons activeFilter={filter} onChange={setFilter} />
					<FrameSelector layout={layout} onChange={setLayout} />

					<button
						onClick={startSequence}
						disabled={isCapturing}
						className={`${
							isCapturing
								? "bg-gray-600 cursor-not-allowed"
								: "bg-blue-600 hover:bg-blue-700"
						} px-6 py-2 rounded-xl font-semibold mt-4`}
					>
						{isCapturing
							? `Taking... ${activeIndex + 1}/${countMap[layout]}`
							: "Start 📷"}
					</button>
				</div>
			) : (
				<div className="flex flex-col items-center gap-4">
					<img
						src={image}
						alt="Captured"
						className="rounded-2xl shadow-lg border-4 border-green-400 w-[400px] object-contain bg-black"
						style={{ filter: filterStyles[filter] }}
					/>
					<div className="flex gap-3">
						<button
							onClick={reset}
							className="bg-gray-700 hover:bg-gray-800 px-6 py-2 rounded-xl"
						>
							Retake 🔄
						</button>
						<button
							disabled={isUploading}
							onClick={saveToServer}
							className={`${
								isUploading
									? "bg-green-400"
									: "bg-green-600 hover:bg-green-700"
							} px-6 py-2 rounded-xl`}
						>
							{isUploading ? "Uploading..." : "Save 💾"}
						</button>
					</div>
					<UploadStatus message={uploadMessage} />
				</div>
			)}
		</div>
	);
}
