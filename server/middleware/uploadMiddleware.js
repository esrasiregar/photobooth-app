import multer from "multer";

const storage = multer.diskStorage({
	destination: (req, file, cb) => cb(null, "uploads/"),
	filename: (req, file, cb) => {
		const uniqueSuffix = Date.now() + ".jpg";
		cb(null, "photo_" + uniqueSuffix);
	},
});

export const upload = multer({ storage });
