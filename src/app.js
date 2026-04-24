import { getData } from "./api/getdata";
import { debounce } from "throttle-debounce";

const createList = (item) => {
  return `<li class="photo-card">
          <img src="${item.webformatURL}" alt="photo" />
          <div class="stats">
              <p class="stats-item">
                  <i class="material-icons">thumb_up</i>${item.likes}
              </p>
              <p class="stats-item">
                  <i class="material-icons">visibility</i>${item.views}
              </p>
              <p class="stats-item">
                  <i class="material-icons">comment</i>${item.comments}
              </p>
              <p class="stats-item">
                  <i class="material-icons">cloud_download</i>${item.downloads}
              </p>
          </div>
      </li>`;
};

let page = 1;

const listItems = document.querySelector(".gallery");
const form = document.querySelector(".search-form");
const loadmore = document.querySelector(".loadmore");

let globalRequest = null;

const inpSearch = debounce(500, async (textRequest) => {
  if (textRequest) {
    try {
      globalRequest = textRequest;
      console.log(textRequest);

      const data = await getData(textRequest, page);
      const markup = data.hits.map((el) => createList(el)).join("");
      listItems.innerHTML = markup;
      loadmore.style.display = "block";
    } catch (err) {
      console.error("sorry there is error", err);
    }
  } else {
    listItems.innerHTML = "";
    loadmore.style.display = "none";
  }
});

const swowMore = async (textRequest, pageRequest) => {
  const data = await getData(textRequest, pageRequest);
  const markup = data.hits.map((el) => createList(el)).join("");
  listItems.insertAdjacentHTML("beforeend", markup);
};

form.addEventListener("input", (event) => {
  page = 1;
  inpSearch(event.target.value);
});

loadmore.addEventListener("click", () => {
  page++;
  swowMore(globalRequest, page);
});
