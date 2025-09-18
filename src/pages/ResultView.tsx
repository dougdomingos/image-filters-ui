import { useLocation } from "react-router";
import ImagePreview from "../components/ImagePreview";

function ResultView() {
  const API_URL = import.meta.env.VITE_API_URL;
  const location = useLocation();

  const { processed_image_url } = location.state || {};

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <ImagePreview imageURL={`${API_URL}${processed_image_url}`} />
    </div>
  );
}

export default ResultView;
