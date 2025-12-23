import { X, Upload, FileText } from "lucide-react";
import { useState, useRef } from "react";
import { Document } from "../types";

interface DocumentUploadModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUpload: (document: Document) => void;
}

const categories = ["Statements", "Tax Documents", "Receipts", "Bills", "Insurance", "Investments", "Loans"];

export function DocumentUploadModal({ isOpen, onClose, onUpload }: DocumentUploadModalProps) {
    const [dragActive, setDragActive] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [selectedCategory, setSelectedCategory] = useState(categories[0]);
    const inputRef = useRef<HTMLInputElement>(null);

    if (!isOpen) return null;

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setSelectedFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const onButtonClick = () => {
        inputRef.current?.click();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedFile) return;

        // Format file size
        const formatSize = (bytes: number) => {
            if (bytes === 0) return '0 Bytes';
            const k = 1024;
            const sizes = ['Bytes', 'KB', 'MB', 'GB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
        };

        // Create new document object
        const newDoc: Document = {
            id: Date.now(),
            name: selectedFile.name,
            type: selectedFile.name.split('.').pop()?.toUpperCase() || 'FILE',
            category: selectedCategory,
            size: formatSize(selectedFile.size),
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            color: 'text-blue-600',
            fileUrl: URL.createObjectURL(selectedFile)
        };

        onUpload(newDoc);
        resetForm();
        onClose();
    };

    const resetForm = () => {
        setSelectedFile(null);
        setSelectedCategory(categories[0]);
        setDragActive(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between p-4 border-b border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-900">Upload Document</h2>
                    <button
                        onClick={onClose}
                        className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    <div
                        className={`relative border-2 border-dashed rounded-xl p-8 transition-colors ${dragActive
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-300 hover:border-gray-400"
                            }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        <input
                            ref={inputRef}
                            type="file"
                            className="hidden"
                            onChange={handleChange}
                        />

                        <div className="flex flex-col items-center justify-center text-center">
                            {selectedFile ? (
                                <>
                                    <div className="bg-blue-100 p-3 rounded-full mb-3">
                                        <FileText className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <p className="text-sm font-medium text-gray-900 mb-1">{selectedFile.name}</p>
                                    <p className="text-xs text-gray-500">
                                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                                    </p>
                                    <button
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }}
                                        className="mt-3 text-xs text-red-600 hover:text-red-700 font-medium"
                                    >
                                        Remove file
                                    </button>
                                </>
                            ) : (
                                <>
                                    <div className="bg-gray-100 p-3 rounded-full mb-3">
                                        <Upload className="w-6 h-6 text-gray-600" />
                                    </div>
                                    <p className="text-sm text-gray-600 mb-1">
                                        <button
                                            type="button"
                                            onClick={onButtonClick}
                                            className="text-blue-600 font-medium hover:underline"
                                        >
                                            Click to upload
                                        </button>
                                        <span className="mx-1">or</span>
                                        drag and drop
                                    </p>
                                    <p className="text-xs text-gray-400">PDF, PNG, JPG up to 10MB</p>
                                </>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Category
                        </label>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={!selectedFile}
                            className={`flex-1 px-4 py-2 text-sm font-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${selectedFile
                                ? "bg-blue-600 hover:bg-blue-700"
                                : "bg-blue-300 cursor-not-allowed"
                                }`}
                        >
                            Upload
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
