/**
 * Allowed variants for rendering the file upload component.
 */
export type FileUploadVarient = "dropzone" | "button" | "compact" | "imagePreview" | "clearable";

/**
 * Theme configuration for styling the file upload component.
 */
export interface FileUploadTheme {
    /** Size of the component (padding, text size) */
    size?: 'sm' | 'md' | 'lg';

    /** Border radius style */
    radius?: 'none' | 'sm' | 'md' | 'lg' | 'full';

    /** Border style for dropzones */
    borderStyle?: 'solid' | 'dashed' | 'dotted';

    /** Icon position in the component (if applicable) */
    iconPlacement?: 'left' | 'top' | 'none';
}

/**
 * Configuration options for the FileUpload component.
 */
export interface FileUploadConfig {
    /** Visual variant to render (dropzone, button, etc.) */
    variant?: FileUploadVarient;

    /** Label text displayed to the user */
    label?: string;

    /** Maximum number of files allowed (0 = single file) */
    maxFiles?: number;

    /** Maximum size per file in megabytes */
    maxSizeMB?: number;

    /** Allowed MIME types (e.g., image/png) */
    accept?: string[];

    /** Optional theme customization */
    theme?: FileUploadTheme;

    /** Show the file list */
    showList?: boolean;
}

/**
 * Props accepted by the FileUpload component.
 */
export interface FileUploadProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Configuration object defining behavior and appearance */
    config?: FileUploadConfig;

    /** Callback when valid files are selected */
    onFileAccept?: (files: File[]) => void;

    /** Callback when files are rejected (invalid type, size, or count) */
    onFileReject?: (files: RejectedFile[]) => void;

    /** Callback when files are changed */
    onFileChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

/**
 * A file that was rejected due to size/type/overflow issues.
 */
export interface RejectedFile {
    file: File;
    reason: string;
}

/**
 * A valid file with optional preview URL for thumbnails.
 */
export type PreviewFile = {
    name: string;
    type: string;
    url?: string;
};