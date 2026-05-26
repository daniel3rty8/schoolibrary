function displayboxes(data, { previewPage = null, shuffle = false } = {}) {
  const box = document.getElementById("books_box");
  box.innerHTML = "";

  // Optionally shuffle a shallow copy of the data using Fisher-Yates
  let itemsToRender = data;
  if (shuffle && Array.isArray(data)) {
    itemsToRender = data.slice();
    for (let i = itemsToRender.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [itemsToRender[i], itemsToRender[j]] = [itemsToRender[j], itemsToRender[i]];
    }
  }

  itemsToRender.forEach(item => {
    const a = document.createElement("a");
    a.className = "book-card";
 
    if (previewPage) {
      a.href = `${previewPage}?id=${encodeURIComponent(item.id)}`;
    } else {
      a.href = "javascript:void(0)";
    }

    a.innerHTML = `
    <div class="image_box">
      <img src="${item.book_photo}" class="imgs">
      <div class="badge">${item.type || 'General'}</div> <!-- Default to 'General' if type is missing -->
    </div>
    <div class="card-content">
      <div class="books_grade">
        Grade ${
          item.grade_level ?? item.grade?.replace("grade", "")
        }
      </div>
      <div class="books_name">${item.book_name}</div>
      <div class="books_dicription">
        ${item.home_dicription} 
      </div>
    </div>
  `;

    box.appendChild(a);
  });
}

window.displayboxes = displayboxes;
