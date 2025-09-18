import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { fetchAvaliableFilters, submitProcessRequest } from "../lib/api";
import ImageInput from "./ImageInput";
import FilterInput from "./FilterInput";

function ProcessForm() {
  const API_URL = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  const [imageURL, setImageURL] = useState<string>("");
  const [avaliableFilters, setAvaliableFilters] = useState<string[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [filterId, setFilterId] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetchAvaliableFilters();
        setAvaliableFilters(response);
      } catch (err) {
        console.error("Error fetching filters:", err);
      }
    };

    fetchData();

    return () => {
      URL.revokeObjectURL(imageURL);
      setImageURL("");
    };
  }, []);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files![0];
    if (file) {
      setImageURL(URL.createObjectURL(file));
      setFile(file);
    }
  };

  const handleImageDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) {
      setImageURL(URL.createObjectURL(file));
      setFile(file);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!file || !filterId) {
      alert("Please select a file and a filter before submitting.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("image", file);
      const response = await submitProcessRequest({
        filter: filterId,
        requestData: formData,
      });
      navigate("/result", { state: response });
    } catch (err) {
      console.error("Error submitting form:", err);
    }
  };

  return (
    <form
      action={`${API_URL}/filters/process?filters=${filterId}`}
      className="flex flex-col gap-3 rounded-xl p-4 shadow-md bg-white"
      onSubmit={handleSubmit}
    >
      <ImageInput
        imagePreviewURL={imageURL}
        handleImageChange={handleImageChange}
        handleImageDrop={handleImageDrop}
      />
      <FilterInput
        filterId={filterId}
        avaliableFilters={avaliableFilters}
        handleSelect={(event) => setFilterId(event.target.value)}
      />
      <button
        type="submit"
        className="px-1 py-2 bg-gray-800 hover:bg-gray-900 rounded-md text-white"
      >
        Process image
      </button>
    </form>
  );
}

export default ProcessForm;
