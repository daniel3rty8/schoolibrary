// URLSearchParams is a standard browser API and works with file://
const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");

const middle_div = document.getElementById("middle_div");
const container = document.getElementById("container");
const bookDetail = document.getElementById("book_detail");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const cancel_container= document.getElementById("cancel_container")

// hide_show2 is a local module, imported with a relative path
window.hide_show2(middle_div, container, cancel_container);
// BOOK DETAILS
const book = window.books.find(b => String(b.id) === String(bookId));

bookDetail.innerHTML = book
  ? `
    <div class="img">
      <img src="${book.book_photo}" class="imgs">
    </div>
    <div class="info_column">
      <div class="details">
        <h1>${book.book_name}</h1>
        <span class="curriculum">${book.curriculum}</span>
        <p class="description">${book.prev_description}</p>
        <span class="size">PDF · ${book.size}</span>
      </div>
      <div class="down_read_btn">
        <a href="${book.file}" download >Download</a> 
        <a href="${book.file}" target="_blank">Read Online</a> 
      </div>
    </div>
  `
  : "<p>Book not found.</p>";

// SEARCH
searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim();
  searchResults.innerHTML = "";

  if (!query) {
    searchResults.style.display = "none";
    return;
  }

  const results = window.searchFilter(window.books, query);

  results.forEach(b => {
    const div = document.createElement("div"); // `location.href` is a standard browser property and works with file://
    div.textContent = b.book_name;
    div.onclick = () => location.href = `preview.html?id=${b.id}`;
    searchResults.appendChild(div);
  });

  searchResults.style.display = "block";
});
