const API_URL = import.meta.env.VITE_API_URL;

type ProcessRequest = {
  requestData: FormData;
  filter: string;
};

async function fetchAvaliableFilters(): Promise<string[]> {
  const response = await fetch(`${API_URL}/filters`);
  if (!response.ok) {
    throw new Error(`Unable to fetch filter list: ${response.status}`);
  }

  const json = await response.json();
  const sortedFilters = json.filters.sort();

  return sortedFilters;
}

async function submitProcessRequest(request: ProcessRequest): Promise<string> {
  const response = await fetch(
    `${API_URL}/filters/process?filters=${request.filter}`,
    {
      method: "POST",
      body: request.requestData,
    }
  );

  if (!response.ok) {
    throw new Error(`Unable to process image: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

export { fetchAvaliableFilters, submitProcessRequest };
