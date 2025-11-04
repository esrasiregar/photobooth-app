import { create } from "zustand";

export const usePhotoStore = create((set) => ({
	image: null,
	capturedImages: [],
	filter: "none",
	layout: "single",
	uploadMessage: "",
	isUploading: false,
	countdown: 0,
	isCapturing: false,
	activeIndex: 0,
	flash: false,

	// ======= Setter =======
	setImage: (image) => set({ image }),
	setCapturedImages: (capturedImages) => set({ capturedImages }),
	setFilter: (filter) => set({ filter }),
	setLayout: (layout) => set({ layout }),
	setUploadMessage: (uploadMessage) => set({ uploadMessage }),
	setIsUploading: (isUploading) => set({ isUploading }),
	setCountdown: (countdown) => set({ countdown }),
	setIsCapturing: (isCapturing) => set({ isCapturing }),
	setActiveIndex: (activeIndex) => set({ activeIndex }),
	setFlash: (flash) => set({ flash }),

	reset: () =>
		set({
			image: null,
			capturedImages: [],
			filter: "none",
			layout: "single",
			uploadMessage: "",
			isUploading: false,
			countdown: 0,
			isCapturing: false,
			activeIndex: 0,
			flash: false,
		}),
}));
