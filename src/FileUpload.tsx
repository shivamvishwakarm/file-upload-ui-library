// file-upload.tsx
import { DropzoneView } from "./view/dropzone-view";
import { ButtonView } from "./view/button-view";
import { CompactView } from "./view/compact-view";
import { ImagePreviewView } from "./view/image-preview-view";
import { ClearableView } from "./view/clearable-view";
import type { FileUploadProps, FileUploadConfig } from "./types";
import { useFileUpload } from "./hooks/useFileUpload";
import { FileUploadList } from "./List";


/**
 * FileUpload is a reusable and accessible file upload component that supports
 * multiple variants and themes. It accepts a config-driven approach for customization.
 *
 * @param config - Configuration object to control appearance and behavior
 * @param props - Additional props to pass to the underlying component
 * @param onFilesSelected - Callback when files are successfully selected
 * @param onRejectedFiles - Callback when files are rejected due to size/type
 */

const variants = {
    dropzone: DropzoneView,
    button: ButtonView,
    compact: CompactView,
    imagePreview: ImagePreviewView,
    clearable: ClearableView,
} as const;

const defaultConfig: FileUploadConfig = {
    variant: "dropzone",
    label: "Upload files",
    theme: {
        size: "md",
        radius: "sm",
        borderStyle: "dashed",
        iconPlacement: "top",
    },
    showList: true,
    maxFiles: 1,
    maxSizeMB: 5,
};

export const FileUpload = ({
    config = defaultConfig,
    onFileAccept,
    onFileReject,
    onFileChange,
    ...props
}: FileUploadProps) => {
    const fileUpload = useFileUpload({
        accept: config?.accept ?? ["image/png"],
        maxSizeMB: config?.maxSizeMB ?? 5,
        maxFiles: config?.maxFiles ?? 1,
        onFileAccept,
        onFileReject,
        onFileChange,
    });


    const VariantComponent = variants[config.variant as keyof typeof variants] ?? DropzoneView;

    return <div>

        <VariantComponent config={config} fileUpload={fileUpload} {...props} />

        {config.showList && (<FileUploadList fileUpload={fileUpload} />)}

    </div>;
};