# 📁 File Upload Component Library

[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Styled%20with-TailwindCSS-38B2AC?logo=tailwindcss)](https://tailwindcss.com/)
[![Radix UI](https://img.shields.io/badge/Built%20with-Radix_UI-3f3f46?logo=radix-ui)](https://www.radix-ui.com/)
[![Storybook](https://img.shields.io/badge/Storybook-Enabled-orange?logo=storybook)](https://storybook.js.org/)


---

A highly customizable, accessible, and config-driven **File Upload Component** inspired by `shadcn/ui`. Built using **Radix UI**, **TailwindCSS**, and **TypeScript**, this component supports multiple variants, themes, and behavior defined via a simple JSON config.

> ⚡ Ideal for projects requiring reusable, styled, and developer-friendly file upload functionality.

---

## ✨ Features

- 📦 Multiple variants: `button`, `dropzone`, `compact`, `imagePreview`, `clearable`
- 🎨 Theme customization: size, border radius, border style, icon placement
- 📑 Config-driven: all behavior controlled via JSON
- ♿ Fully accessible: keyboard + screen reader support
- 📷 Image previews + file list support
- 🧪 Storybook support for visual testing
- ✅ Built with Radix UI, TailwindCSS, and TypeScript
- 🚫 No backend required (upload logic is mocked)

---

## 📦 Installation

Clone the project and build the local package:

```bash
npm i
npm build
npm pack
```

```bash
import { FileUpload } from "file-upload-component";

const config = {
  variant: "dropzone",
  label: "Upload your image",
  maxFiles: 3,
  maxSizeMB: 5,
  accept: ["image/png", "image/jpeg"],
  showList: true,
  theme: {
    size: "md",
    radius: "lg",
    borderStyle: "dashed",
    iconPlacement: "top"
  }
};

<FileUpload
  config={config}
  onFileAccept={(files) => console.log("Accepted", files)}
  onFileReject={(rejected) => console.log("Rejected", rejected)}
  onFileChange={(e) => console.log("Changed", e.target.files)}
/>
```

🔧 Config Schema
| Key                 | Type                                                                 | Description                 |
|---------------------|----------------------------------------------------------------------|-----------------------------|
| variant             | "dropzone" | "button" | "compact" | "imagePreview" | "clearable"            | UI variant style           |
| label               | string                                                               | Label text                  |
| maxFiles            | number                                                               | Maximum number of files     |
| maxSizeMB           | number                                                               | Maximum size per file (MB)  |
| accept              | string[]                                                             | Allowed MIME types          |
| showList            | boolean                                                              | Show file preview list      |
| theme.size          | "sm" | "md" | "lg"                                                   | Padding and font size       |
| theme.radius        | "none" | "sm" | "md" | "lg" | "xl" | "full"                          | Border radius               |
| theme.borderStyle   | "solid" | "dashed" | "dotted"                                        | Border styling              |
| theme.iconPlacement | "left" | "top" | "none"                                              | Icon placement              |


🧪 Demo / Live Editor

link: 


🧾 Storybook

This component includes a Storybook for visual testing:

```bash
npm run storybook
```

📂 File Structure
```plaintext
src/
├── file-upload.tsx
├── index.tsx
├── types.ts
├── hooks/
│   └── useFileUpload.ts
├── utils.ts
├── view/
│   ├── button-view.tsx
│   ├── dropzone-view.tsx
│   ├── compact-view.tsx
│   ├── image-preview-view.tsx
│   └── clearable-view.tsx
└── List.tsx
```

🧑‍💻 Author

Shivam Vishwakarma
