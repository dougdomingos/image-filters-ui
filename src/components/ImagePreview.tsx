interface ImagePreviewProps {
  imageURL: string;
}

function ImagePreview({ imageURL }: ImagePreviewProps) {
  return (
    <div className="max-w-lg max-h-lg">
      {imageURL && <img src={imageURL} alt="Image preview" className="w-full h-full" />}
    </div>
  );
}

export default ImagePreview;
