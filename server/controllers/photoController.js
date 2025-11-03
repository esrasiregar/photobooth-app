import fs from "fs";
import path from "path";

export const uploadPhoto = (req, res) => {
	if (!req.file) {
		return res
			.status(400)
			.json({ message: "Tidak ada foto yang diupload" });
	}

	res.json({
		message: "✅ Foto berhasil diupload!",
		filename: req.file.filename,
		fileUrl: `/uploads/${req.file.filename}`,
	});
};

// Get All
export const getAllPhotos = (req, res) => {
	const uploadsDir = path.resolve("uploads");

	fs.readdir(uploadsDir, (err, files) => {
		if (err) {
			console.error(err);
			return res
				.status(500)
				.json({ message: "Gagal membaca folder upload" });
		}

		// Filter hanya file gambar
		const photos = files
			.filter(
				(f) =>
					f.endsWith(".jpg") ||
					f.endsWith(".jpeg") ||
					f.endsWith(".png")
			)
			.map((file) => ({
				filename: file,
				url: `/uploads/${file}`,
			}));

		res.json({ photos });
	});
};

// Delete Photo
export const deletePhoto = (req, res) => {
	const { filename } = req.params;
	const filePath = path.resolve("uploads", filename);

	fs.unlink(filePath, (err) => {
		if (err) {
			console.error(err);
			return res
				.status(404)
				.json({ message: "Foto tidak ditemukan atau gagal dihapus" });
		}

		res.json({ message: "🗑️ Foto berhasil dihapus!" });
	});
};
