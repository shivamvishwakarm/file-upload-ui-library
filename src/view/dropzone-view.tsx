// dropzone-view.tsx
// import { Label } from "@radix-ui/react-label";
import clsx from "clsx";
import { getBaseClasses } from "../utils";
import type { FileUploadConfig } from "../types";
import { Upload } from "lucide-react"

interface DropzoneViewProps {
    config: FileUploadConfig;
    fileUpload: ReturnType<typeof import("../hooks/useFileUpload")["useFileUpload"]>;
}

export const DropzoneView = ({ config, fileUpload }: DropzoneViewProps) => {
    const { label = "Upload files", theme } = config ?? {};
    const {
        fileInputRef,
        handleClick,
        handleDrop,
        handleDragLeave,
        handleDragOver,
        isDragging,
    } = fileUpload;

    return (
        <>
            <div
                role="button"
                tabIndex={0}
                onClick={handleClick}
                onKeyDown={(e) => e.key === "Enter" && handleClick()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={clsx(
                    getBaseClasses({ theme }),
                    "flex flex-col items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                    isDragging ? "border-blue-500 bg-blue-50" : "border-neutral-300"
                )}
                aria-live="polite"
            >
                <Upload color="gray" />
                <p className="mt-1 text-xs text-gray-500">Drag and drop files here</p>
                <p className="text-sm text-gray-500">{label}</p>
            </div>

            {/* Move input outside the clickable div */}
            <input
                onChange={fileUpload.handleFileChange}
                ref={fileInputRef}
                type="file"
                className="sr-only"
                aria-label={label}
            />
        </>
    );
};