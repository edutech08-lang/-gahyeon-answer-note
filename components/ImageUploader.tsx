"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

interface Props {
  onImageSelect: (base64: string, preview: string) => void;
  preview: string | null;
}

export default function ImageUploader({ onImageSelect, preview }: Props) {
  const [isDragging, setIsDragging] = useState(false);

  const onDrop = useCallback((files: File[]) => {
    const file = files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      const base64 = dataUrl.split(",")[1];
      onImageSelect(base64, dataUrl);
    };
    reader.readAsDataURL(file);
  }, [onImageSelect]);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    onDragEnter: () => setIsDragging(true),
    onDragLeave: () => setIsDragging(false),
    onDropAccepted: () => setIsDragging(false),
    accept: { "image/*": [".jpg", ".jpeg", ".png", ".gif", ".webp"] },
    maxFiles: 1,
  });

  return (
    <div className="w-full">
      <h2 className="text-lg font-semibold text-neutral-300 mb-3">문제 사진 업로드</h2>
      <div
        {...getRootProps()}
        className={`
          w-full min-h-44 rounded-lg border-2 border-dashed
          flex flex-col items-center justify-center cursor-pointer
          transition-all duration-200
          ${isDragging
            ? "border-blue-500 bg-blue-950/20"
            : "border-neutral-700 bg-neutral-900 hover:border-neutral-500"
          }
        `}
      >
        <input {...getInputProps()} />
        {preview ? (
          <div className="w-full p-4">
            <img
              src={preview}
              alt="업로드된 문제"
              className="max-h-64 mx-auto rounded-lg object-contain"
            />
            <p className="text-center mt-3 text-neutral-500 text-sm">
              클릭하거나 드래그해서 다시 업로드
            </p>
          </div>
        ) : (
          <div className="text-center p-8">
            <div className="text-5xl mb-3">📷</div>
            <p className="text-neutral-400 font-medium mb-1">
              문제 사진을 드래그하거나 클릭해서 업로드하세요
            </p>
            <p className="text-neutral-600 text-sm">JPG, PNG, GIF, WEBP 지원</p>
          </div>
        )}
      </div>
    </div>
  );
}
