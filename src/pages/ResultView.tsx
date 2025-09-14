import { useLocation } from "react-router";

function ResultView() {
  const API_URL = import.meta.env.VITE_API_URL;
  const location = useLocation();

  const { processed_image_url } = location.state || {};
  console.log(location.state);

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <img src={`${API_URL}${processed_image_url}`} alt="Result image" />
    </div>
  );
}

export default ResultView;
