import axios from "axios";

const API_URL = "https://pixabay.com/api/";
const API_KEY = process.env.PIXABAY_API_KEY;

const gallery = document.querySelector("#gallery");
const loadMoreButton = document.querySelector("#load-more");

let page = 1;
const perPage = 12;

async function fetchImages() {
  try {
    const response = await axios.get(API_URL, {
      params: {
        key: API_KEY,
        editors_choice: true,
        image_type: "photo",
        per_page: perPage,
        page,
      },
    });

    renderImages(response.data.hits);
  } catch (error) {
    console.error("Помилка завантаження зображень:", error);
  }
}

function renderImages(images) {
  images.forEach((image) => {
    const img = document.createElement("img");

    img.src = image.webformatURL;
    img.alt = image.tags;
    img.classList.add("gallery-image");

    gallery.append(img);
  });
}

loadMoreButton.addEventListener("click", () => {
  page += 1;
  fetchImages();
});

fetchImages();
