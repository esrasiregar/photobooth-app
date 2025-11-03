// src/config/photoLayouts.js
const photoLayouts = {
	single: {
		name: "1 Photo",
		cols: 1,
		rows: 1,
		photoWidth: 800, // resolusi asli tinggi
		photoHeight: 600,
		gap: 20,
		margin: 40,
		displayScale: 0.5,
		quality: 0.95,
	},

	grid4: {
		name: "4 Photos (2x2)",
		cols: 2,
		rows: 2,
		photoWidth: 800,
		photoHeight: 600,
		gap: 20,
		margin: 40,
		displayScale: 0.5,
		quality: 0.95,
	},

	strip6: {
		name: "6 Photos (2x3)",
		cols: 2,
		rows: 3,
		photoWidth: 800,
		photoHeight: 600,
		gap: 15,
		margin: 40,
		displayScale: 0.5,
		quality: 0.95,
	},

	polaroid: {
		name: "Polaroid Style",
		cols: 1,
		rows: 1,
		photoWidth: 800,
		photoHeight: 600,
		gap: 0,
		margin: 60,
		displayScale: 0.5,
		quality: 0.95,
	},
};

export default photoLayouts;
