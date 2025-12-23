import { X, FileText, Download, Calendar, Tag, HardDrive } from "lucide-react";
import { Document } from "../types";

interface DocumentPreviewModalProps {
    document: Document | null;
    isOpen: boolean;
    onClose: () => void;
    onDownload: (doc: Document) => void;
}

export function DocumentPreviewModal({ document, isOpen, onClose, onDownload }: DocumentPreviewModalProps) {
    if (!isOpen || !document) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between p-4 border-b border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-600" />
                        Document Preview
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6">
                    {document.fileUrl ? (
                        document.type === 'PDF' ? (
                            <iframe
                                src={document.fileUrl}
                                className="w-full h-96 rounded-lg mb-6 border border-gray-200"
                                title="PDF Preview"
                            />
                        ) : (
                            <div className="w-full h-96 mb-6 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center border border-gray-200">
                                <img
                                    src={document.fileUrl}
                                    alt="Preview"
                                    className="max-w-full max-h-full object-contain"
                                />
                            </div>
                        )
                    ) : (
                        <div className="bg-gray-50 rounded-lg p-12 mb-6 flex flex-col items-center justify-center border-2 border-dashed border-gray-200">
                            <FileText className="w-24 h-24 text-gray-300 mb-4" />
                            <p className="text-gray-500 font-medium">Preview not available</p>
                            <p className="text-sm text-gray-400">This is a mock document</p>
                        </div>
                    )}

                    <div className="space-y-4">
                        <h3 className="text-xl font-medium text-gray-900">{document.name}</h3>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Tag className="w-5 h-5 text-gray-400" />
                                <div>
                                    <p className="text-xs text-gray-500">Category</p>
                                    <p className="text-sm font-medium text-gray-900">{document.category}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <HardDrive className="w-5 h-5 text-gray-400" />
                                <div>
                                    <p className="text-xs text-gray-500">Size</p>
                                    <p className="text-sm font-medium text-gray-900">{document.size}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Calendar className="w-5 h-5 text-gray-400" />
                                <div>
                                    <p className="text-xs text-gray-500">Date Added</p>
                                    <p className="text-sm font-medium text-gray-900">{document.date}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <FileText className="w-5 h-5 text-gray-400" />
                                <div>
                                    <p className="text-xs text-gray-500">Type</p>
                                    <p className="text-sm font-medium text-gray-900">{document.type}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                    >
                        Close
                    </button>
                    <button
                        onClick={() => onDownload(document)}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        <Download className="w-4 h-4" />
                        Download File
                    </button>
                </div>
            </div>
        </div>
    );
}
