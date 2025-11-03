export async function uploadPhotoToServer(image) {
	const blob = await fetch(image).then((res) => res.blob());
	const formData = new FormData();
	formData.append("photo", blob, "photo.jpg");

	const res = await fetch("http://localhost:5000/api/photos/upload", {
		method: "POST",
		body: formData,
	});

	if (!res.ok) throw new Error("Server Error");
	return await res.json();
}

export async function getAllPhotos() {
	const res = await fetch("http://localhost:5000/api/photos");
	if (!res.ok) throw new Error("Gagal mengambil galeri foto");
	return await res.json();
}

export async function deletePhoto(filename) {
	const res = await fetch(`http://localhost:5000/api/photos/${filename}`, {
		method: "DELETE",
	});

	if (!res.ok) throw new Error("Gagal menghapus foto");
	return await res.json();
}
