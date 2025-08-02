import { createContext, useContext } from 'react';
import type { RejectedFile, FileUploadConfig, PreviewFile } from './types';
import type { useFileUpload } from './hooks/useFileUpload';

type UseFileUploadReturn = ReturnType<typeof useFileUpload>;

interface FileUploadContextProps extends UseFileUploadReturn {
    config?: FileUploadConfig;
    previews: PreviewFile[];
    rejectedFiles: RejectedFile[];
}

export const FileUploadContext = createContext<FileUploadContextProps | undefined>(undefined);

export function useFileUploadContext() {
    const ctx = useContext(FileUploadContext);
    if (!ctx) {
        throw new Error("FileUpload components must be used within <FileUpload.Root>");
    }
    return ctx;
}