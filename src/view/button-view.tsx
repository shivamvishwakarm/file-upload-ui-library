// components/file-upload/button-view.tsx
import { Label } from "@radix-ui/react-label";
import type { FileUploadConfig } from "../types";
import { clsx } from "clsx";
import { getBaseClasses } from "../utils";
import { Upload } from "lucide-react"

interface ButtonViewProps {
    config: FileUploadConfig;
    fileUpload: ReturnType<typeof import("../hooks/useFileUpload")["useFileUpload"]>;
}

export const ButtonView: React.FC<ButtonViewProps> = ({ config, fileUpload }) => {
    const { label = "Upload", theme } = config;
    const { fileInputRef, handleClick } = fileUpload;

    return (
        <div className="inline-flex flex-col space-y-2">
            <Label htmlFor="file-upload-button" className="sr-only">
                {label}
            </Label>

            <button
                id="file-upload-button"
                type="button"
                onClick={handleClick}
                className={clsx(

                    getBaseClasses({ theme }),
                    "inline-flex border border-solid border-neutral-700 items-center justify-center px-4 py-2 text-sm font-medium  bg-white  shadow-sm hover:bg-neutral-100/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 gap-2 cursor-pointer text-neutral-700"
                )}
            >
                <Upload className="text-neutral-700" />
                {label}
            </button>

            <input
                ref={fileInputRef}
                type="file"
                className="sr-only"
                aria-label={label}
                onChange={fileUpload.handleFileChange}
                multiple={!!config.maxFiles}
            />
        </div>
    );
};