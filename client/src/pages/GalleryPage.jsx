import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllPhotos, deletePhoto } from "../api/photoApi";

export default function GalleryPage() {
	const navigate = useNavigate();
	const [photos, setPhotos] = useState([]);
	const [loading, setLoading] = useState(true);
	const [deleting, setDeleting] = useState(null);

	const fetchPhotos = async () => {
		try {
			const data = await getAllPhotos();
			setPhotos(data.photos);
		} catch (err) {
			console.error(err);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchPhotos();
	}, []);

	const handleDelete = async (filename) => {
		if (!confirm("Yakin ingin menghapus foto ini?")) return;
		setDeleting(filename);
		try {
			await deletePhoto(filename);
			setPhotos((prev) => prev.filter((p) => p.filename !== filename));
		} catch {
			alert("❌ Gagal menghapus foto");
		} finally {
			setDeleting(null);
		}
	};

	if (loading)
		return (
			<div className="min-h-screen flex items-center justify-center text-white">
				Loading gallery...
			</div>
		);

	return (
		<div className="min-h-screen bg-gray-900 text-white flex flex-col items-center px-4 py-8">
			<h1 className="text-3xl font-bold mb-6">🖼️ Photo Gallery</h1>
			<button
				onClick={() => navigate("/camera")}
				className="bg-gray-700 hover:bg-gray-800 px-4 py-2 rounded-lg mb-6"
			>
				⬅ Back to Camera
			</button>

			{photos.length === 0 ? (
				<p>Tidak ada foto yang diupload.</p>
			) : (
				<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
					{photos.map((photo) => (
						<div
							key={photo.filename}
							className="relative border-2 border-gray-700 rounded-lg overflow-hidden group"
						>
							<img
								src={`http://localhost:5000${photo.url}`}
								alt={photo.filename}
								className="w-full h-48 object-cover group-hover:opacity-75 transition"
							/>
							<button
								onClick={() => handleDelete(photo.filename)}
								disabled={deleting === photo.filename}
								className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded-md text-xs opacity-0 group-hover:opacity-100 transition"
							>
								{deleting === photo.filename ? "..." : "🗑️"}
							</button>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
