import React, { useState } from 'react';
import UploadIcon from '@/assets/svg/upload.svg';

interface FileUploadProps {
  handleImageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ handleImageChange }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setUploadedFile(file);
      handleImageChange({
        target: { files: [file] } as unknown as HTMLInputElement,
      } as React.ChangeEvent<HTMLInputElement>);
    }
  };

  const handleClick = () => {
    if (!uploadedFile) {
      document.getElementById('image-upload')?.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setUploadedFile(file);
    handleImageChange(e);
  };

  const clearUpload = () => {
    setUploadedFile(null);
    const input = document.getElementById('image-upload') as HTMLInputElement;
    if (input) input.value = ''; // Clear the input
  };

  return (
    <div
      className={`mt-3 grid w-full cursor-pointer place-items-center rounded-md border-2 py-8 text-accent ${
        isDragging ? 'border-primary' : 'border-accent-foreground'
      }`}
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {uploadedFile ? (
        <div className="flex flex-col items-center">
          <p className="mb-2 font-medium">{uploadedFile.name}</p>
          <button
            onClick={clearUpload}
            className="rounded-md bg-red-500 px-4 py-2 text-white"
          >
            Clear Upload
          </button>
        </div>
      ) : (
        <>
          <img src={UploadIcon} className="h-6 w-6" alt="Upload Icon" />
          <p className="font-medium">Upload proof here</p>
        </>
      )}
      <input
        id="image-upload"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default FileUpload;
