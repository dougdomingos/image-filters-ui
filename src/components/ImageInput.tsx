interface ImageInputProps {
  imagePreviewURL: string;
  handleImageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleImageDrop: (event: React.DragEvent<HTMLDivElement>) => void;
}

function ImageInput({
  imagePreviewURL,
  handleImageChange,
  handleImageDrop,
}: ImageInputProps) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* File Upload Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload Box */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleImageDrop}
          className="border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center p-8 text-center cursor-pointer hover:bg-gray-50 transition"
        >
          <p className="text-gray-700">Drag and drop an image</p>
          <p className="text-gray-500 my-2">or</p>
          <label className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 cursor-pointer">
            Upload image
            <input
              type="file"
              className="hidden"
              onChange={handleImageChange}
              accept="image/png, image/jpeg"
            />
          </label>
        </div>

        {/* File Preview */}
        <div className="border border-gray-300 rounded-lg flex items-center justify-center p-2 text-gray-500 w-64 h-44">
          {!imagePreviewURL && "No image selected"}
          {imagePreviewURL && <img src={imagePreviewURL} className="max-h-full max-w-full" />}
        </div>
      </div>
    </div>
  );
}

export default ImageInput;
