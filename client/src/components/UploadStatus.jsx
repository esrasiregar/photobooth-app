export default function UploadStatus({ message }) {
	if (!message) return null;
	return <p className="text-sm mt-3 text-green-400">{message}</p>;
}
