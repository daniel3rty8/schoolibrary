// ELEMENT REFERENCES
const middle_div = document.getElementById("middle_div");
const login_div = document.getElementById("login_div");
const container = document.getElementById("container");
const typeButtons = document.querySelectorAll("#navigation2 .btn");
const gradeSelect = document.getElementById("grade-level");
const navigation2 = document.getElementById("navigation2");
const navigation1 = document.getElementById("navigation1");
const searchInput = document.getElementById("searchInput");

// STATE 

let selectedType = "All";
let searchQuery = "";

// RESPONSIVE NAV 
// RESPONSIVE NAV
window.hide_show(middle_div, login_div,container,navigation2)
//  MAIN DISPLAY PIPELINE 
function updateDisplay() {
  let filtered = window.applyFilters(
    window.quiz_datas,
    gradeSelect.value,
    selectedType
  );

  filtered = window.searchFilter(filtered, searchQuery);

  window.displayboxes(filtered, { shuffle: true });
  window.displayboxes(filtered, {
    previewPage: window.PREVIEW_PAGES.quiz,
    shuffle: true
  });
}
//  FILTER EVENTS 
gradeSelect.addEventListener("change", updateDisplay);

typeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    selectedType = btn.dataset.type;
    updateDisplay();
  });
});

// SEARCH 
searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value.trim();
  updateDisplay();
});

//  INITIAL RENDER 
updateDisplay();
 
