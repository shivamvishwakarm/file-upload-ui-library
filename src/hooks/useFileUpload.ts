// src/hooks/useFileUpload.ts
import { useRef, useState, useEffect } from 'react';
import { processFiles } from '../utils';
import type { RejectedFile, PreviewFile } from '../types';

interface UseFileUploadOptions {
    maxFiles?: number; // Max number of files allowed
    onFileAccept?: (files: File[]) => void;
    onFileReject?: (rejected: RejectedFile[]) => void;
    onFileChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    maxSizeMB?: number;
    accept?: string[];
}

/**
 * Custom hook to handle file uploads with validations, preview generation, and drag-and-drop support.
 */
export const useFileUpload = ({
    maxFiles = 1,
    onFileAccept,
    onFileReject,
    onFileChange,
    maxSizeMB,
    accept,
}: UseFileUploadOptions) => {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [previews, setPreviews] = useState<PreviewFile[]>([]);
    const objectUrlsRef = useRef<string[]>([]);

    /**
     * Clean up all object URLs from previews.
     */
    const cleanupUrls = () => {
        objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
        objectUrlsRef.current = [];
    };

    /**
     * Validate a file against size and type constraints.
     */
    const validateFile = (file: File): { valid: boolean; reason?: string } => {
        if (maxSizeMB && file.size / 1024 / 1024 > maxSizeMB) {
            return { valid: false, reason: `File exceeds ${maxSizeMB}MB limit` };
        }
        if (accept && !accept.includes(file.type)) {
            return { valid: false, reason: `File type "${file.type}" not allowed` };
        }
        return { valid: true };
    };

    /**
     * Handle a batch of files: validate, process, generate previews, and update state.
     */
    const handleFiles = (incomingFiles: File[]) => {
        if (incomingFiles.length === 0) return;

        const maxFilesAllowed = maxFiles || 1;
        const alreadySelected = previews.length;
        const slotsRemaining = maxFilesAllowed - alreadySelected;

        const trimmedFiles = incomingFiles.slice(0, slotsRemaining);
        const validFiles: File[] = [];
        const rejectedFiles: RejectedFile[] = [];

        for (const file of trimmedFiles) {
            const { valid, reason } = validateFile(file);
            if (valid) {
                validFiles.push(file);
            } else {
                rejectedFiles.push({ file, reason: reason! });
            }
        }

        // Reject overflow files
        const overflowFiles = incomingFiles.slice(slotsRemaining);
        for (const file of overflowFiles) {
            rejectedFiles.push({
                file,
                reason: `Only ${maxFilesAllowed} file(s) allowed.`,
            });
        }

        // Callback notifications
        if (validFiles.length > 0 && onFileAccept) {
            onFileAccept(validFiles);
        }
        if (rejectedFiles.length > 0 && onFileReject) {
            onFileReject(rejectedFiles);
        }

        // Process and store preview URLs
        cleanupUrls();
        const { previews: newPreviews, urls } = processFiles(validFiles);
        objectUrlsRef.current = urls;
        setPreviews((prev) => [...prev, ...newPreviews]);
    };




    /**
     * Remove a file at a specific index.
     */
    const removeFile = (index: number) => {
        setPreviews((prev) => prev.filter((_, i) => i !== index));
    };

    /**
     * Clear all selected files and previews.
     */
    const clearFiles = () => {
        cleanupUrls();
        setPreviews([]);
    };

    /**
     * Programmatically trigger the file input.
     */
    const handleClick = () => {
        fileInputRef.current?.click();
        console.log("handleClick");
    };

    /**
     * Handle drag-over event for dropzone.
     */
    const handleDragOver = (e: React.DragEvent<HTMLElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    /**
     * Handle drag-leave event.
     */
    const handleDragLeave = () => {
        setIsDragging(false);
    };

    /**
     * Handle file drop.
     */
    const handleDrop = (e: React.DragEvent<HTMLElement>) => {
        e.preventDefault();
        setIsDragging(false);
        handleFiles(Array.from(e.dataTransfer.files));
    };

    /**
     * Handle manual file selection via input.
     */
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleFiles(e.target.files ? Array.from(e.target.files) : []);
        if (fileInputRef.current) {
            fileInputRef.current.value = ''; // Allow re-upload of same file
        }

        //  Call the consumer-defined onFileChange handler
        onFileChange?.(e);
    };

    // Cleanup object URLs on unmount
    useEffect(() => {
        return () => cleanupUrls();
    }, []);

    return {
        fileInputRef,
        isDragging,
        previews,
        removeFile,
        clearFiles,
        handleClick,
        handleDragOver,
        handleDragLeave,
        handleDrop,
        handleFileChange,
    };
};