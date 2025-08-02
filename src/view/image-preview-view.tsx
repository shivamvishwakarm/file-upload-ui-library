// components/file-upload/image-preview-view.tsx
import { DropzoneView } from "./dropzone-view";
import type { FileUploadConfig } from "../types";

interface ImagePreviewViewProps {
    config: FileUploadConfig;
    fileUpload: ReturnType<typeof import("../hooks/useFileUpload")["useFileUpload"]>;
}

export const ImagePreviewView: React.FC<ImagePreviewViewProps> = ({
    config,
    fileUpload,
}) => {
    const { previews, removeFile } = fileUpload;

    return (
        <div className="space-y-4">
            <DropzoneView config={config} fileUpload={fileUpload} />

            {previews.length > 0 && (
                <div
                    className="grid grid-cols-3 gap-4"
                    role="list"
                    aria-label="Preview images"
                    aria-live="polite"
                >
                    {previews.map((file, i) => (
                        <div key={i} className="relative group" role="listitem">
                            {file.url ? (
                                <img
                                    src={file.url}
                                    alt={file.name || "uploaded file"}
                                    className="w-full h-32 object-cover rounded shadow"
                                    aria-describedby={file.type}
                                />
                            ) : (
                                <div className="w-full h-32 flex items-center justify-center bg-gray-100 text-xs text-gray-500 rounded">
                                    {file.name}
                                </div>
                            )}

                            {/* Remove Button */}
                            <button
                                type="button"
                                onClick={() => removeFile(i)}
                                className="absolute top-[-0.2rem] right-1 rounded-full text-neutral-400 hover:text-neutral-700 text-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
                                aria-label={`Remove ${file.name || 'file'}`}
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};