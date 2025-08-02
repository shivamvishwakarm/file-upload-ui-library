// components/file-upload/compact-view.tsx
import { Label } from "@radix-ui/react-label";
import type { FileUploadConfig } from "../types";
import { clsx } from "clsx";

interface CompactViewProps {
    config: FileUploadConfig;
    fileUpload: ReturnType<typeof import("../hooks/useFileUpload")["useFileUpload"]>;
}

export const CompactView: React.FC<CompactViewProps> = ({ config, fileUpload }) => {
    const { label = "Upload" } = config;
    const { fileInputRef, handleClick } = fileUpload;

    return (
        <div
            role="button"
            tabIndex={0}
            onClick={handleClick}
            onKeyDown={(e) => e.key === "Enter" && handleClick()}
            aria-label={label}
            className={clsx(
                "inline-flex items-center space-x-2 text-blue-600 text-sm cursor-pointer hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            )}
        >
            <span className="text-lg">📁</span>
            <span>{label}</span>
            <Label htmlFor="file-upload-compact" className="sr-only">
                {label}
            </Label>
            <input
                id="file-upload-compact"
                ref={fileInputRef}
                type="file"
                className="sr-only"
                aria-label={label}
            />
        </div>
    );
};