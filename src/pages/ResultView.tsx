import { useLocation, useNavigate } from "react-router";

function ResultView() {
  const API_URL = import.meta.env.VITE_API_URL;
  const location = useLocation();
  const navigate = useNavigate();

  const { processed_image_url } = location.state || {};
  const imageURL = `${API_URL}${processed_image_url}`;

  const handleReturnClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    navigate(-1);
  };

  return (
    <div className="relative w-screen h-screen flex justify-center items-center">
      <div className="max-w-2xl max-h-2xl bg-gray-50 rounded-xl p-4 shadow-md">
        {imageURL && (
          <img src={imageURL} alt="Image preview" className="w-full h-full" />
        )}
      </div>
      <button
        onClick={handleReturnClick}
        className="absolute top-4 left-4 bg-gray-50 hover:bg-gray-100 p-2 rounded-full shadow-md text-2xl"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#1a1a1a"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
    </div>
  );
}

export default ResultView;
