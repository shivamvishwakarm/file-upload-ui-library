import type { Meta, StoryObj } from "@storybook/react";
import { FileUpload } from "../FileUpload";

const meta: Meta<typeof FileUpload> = {
    title: "Components/FileUpload",
    component: FileUpload,
};

export default meta;

type Story = StoryObj<typeof FileUpload>;

export const Dropzone: Story = {
    args: {
        config: {
            "variant": "dropzone",
            "label": ".png .jpg upto 5 mb ",

            "theme": {
                "size": "lg",
                "radius": "md",
                "borderStyle": "dashed",
                "iconPlacement": "top"
            },

            "showList": true
        },
    },
};

export const Button: Story = {
    args: {
        config: {
            "variant": "button",
            "label": "Upload File",
            "showList": true
        },
    },
};

export const Compact: Story = {
    args: {
        config: {
            variant: "compact",
            label: "Upload",
        },
    },
};

export const ImagePreview: Story = {
    args: {
        config: {
            "variant": "imagePreview",
            "label": "Drag and drop files here"
        },
    },
    parameters: {
        docs: {
            description: {
                story: "Image preview with preview thumbnails.",
            },
        },

        layout: "centered",
    },
};

export const Clearable: Story = {
    args: {
        config: {
            "variant": "clearable",
            "label": "Input",
            "theme": {
                "size": "lg",
                "radius": "md",
                "borderStyle": "dashed",
                "iconPlacement": "top"
            }
        },
    },
};