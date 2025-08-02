import { useId, useState } from "react";
import { X } from "lucide-react";
import type { FileUploadConfig } from "../types";
import { getBaseClasses } from "../utils";
import clsx from "clsx";

interface ClearableProps {
    config: FileUploadConfig;
    fileUpload: ReturnType<typeof import("../hooks/useFileUpload")["useFileUpload"]>;
}

export const ClearableView = ({ config, fileUpload }: ClearableProps) => {
    const { removeFile, handleClick } = fileUpload;
    const { theme, label } = config;
    const inputId = useId();
    const [value, setValue] = useState("");

    const handleClear = () => {
        setValue("");
        // Optional: clear any files in the upload hook too if needed
        removeFile?.(0); // or fileUpload.clearFiles() if you implement that
    };

    return (
        <div className="w-full max-w-sm space-y-1">
            <label htmlFor={inputId} className="block sr-only text-sm font-medium text-gray-700">
                {label || ""}
            </label>
            <div className={clsx(
                getBaseClasses({ theme }), "relative border-none ")}>
                <input
                    id={inputId}
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="w-full pr-10 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={config.label || "Input"}
                    aria-describedby={`${inputId}-desc`}
                />
                {value && (
                    <button
                        onClick={handleClear}
                        onKeyDown={(e) => e.key === "Enter" && handleClick()}

                        type="button"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full mr-2"
                        aria-label="Clear input"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

        </div>
    );
};

