const photoLayouts = {
	single: {
		name: "1 Photo",
		cols: 1,
		rows: 1,
		photoWidth: 1000,
		photoHeight: 800, // 5:4 ratio
		gap: 20,
		margin: 40,
	},

	grid4: {
		name: "4 Photos (2×2)",
		cols: 2,
		rows: 2,
		photoWidth: 1000,
		photoHeight: 800,
		gap: 20,
		margin: 40,
	},

	strip6: {
		name: "6 Photos (2×3)",
		cols: 2,
		rows: 3,
		photoWidth: 1000,
		photoHeight: 800,
		gap: 15,
		margin: 40,
	},
};

export default photoLayouts;
