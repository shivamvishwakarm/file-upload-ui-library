

import type { PreviewFile, FileUploadConfig } from './types';
import clsx from "clsx";


export function processFiles(files: File[]): { previews: PreviewFile[]; urls: string[] } {
    const previews: PreviewFile[] = [];
    const urls: string[] = [];

    for (const file of files) {
        if (file.type.startsWith('image/')) {
            const url = URL.createObjectURL(file);
            previews.push({ name: file.name, type: file.type, url });
            urls.push(url);
        } else {
            previews.push({ name: file.name, type: file.type });
        }
    }

    return { previews, urls };
}



export function getBaseClasses(config: FileUploadConfig) {
    const {
        theme = {}
    } = config;

    const {
        size = "md",
        radius = "xl",
        borderStyle = "dashed",
    } = theme;

    const sizeMap = {
        sm: "p-2 text-sm",
        md: "p-4 text-base",
        lg: "p-6 text-lg",
    };

    const radiusMap = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-2xl",
        full: "rounded-full",
    };

    const borderMap = {
        solid: "border-2 border-solid",
        dashed: "border-2 border-dashed",
        dotted: "border-2 border-dotted",
    };

    return clsx(
        sizeMap[size as keyof typeof sizeMap] ?? sizeMap.md,
        radiusMap[radius as keyof typeof radiusMap] ?? radiusMap.xl,
        borderMap[borderStyle as keyof typeof borderMap] ?? borderMap.dashed,
        "transition-colors duration-200 text-center border-gray-300"
    );
}