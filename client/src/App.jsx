import { Routes, Route, Navigate } from "react-router-dom";
import CameraPage from "./pages/CameraPage";
import GalleryPage from "./pages/GalleryPage";

export default function App() {
	return (
		<Routes>
			<Route path="/" element={<Navigate to="/camera" />} />
			<Route path="/camera" element={<CameraPage />} />
			<Route path="/gallery" element={<GalleryPage />} />
		</Routes>
	);
}
