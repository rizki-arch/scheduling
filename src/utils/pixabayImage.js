const PIXABAY_API_KEY = "48121990-9e9aebc5695a67ddae978e731";
export async function fetchPixabayImages(query = "landscape") {
    const response = await fetch(
      `https://pixabay.com/api/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(
        query
      )}&image_type=photo&per_page=12`
    );
    const data = await response.json();
    return data.hits.map((item) => item.webformatURL);
}
  