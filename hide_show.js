//for home page
function hide_show(middle_div,login_div,container){
   let menuOpen =false

  // Initial check and update on load
  if (window.innerWidth >= 768) { // Use 768px for tablet/desktop breakpoint
    menuOpen = true;
  }
  updateUI();

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      menuOpen = true;
    } else {
      menuOpen = false;
    }
    updateUI();
  });

function updateUI(){
    if (login_div) { // Check if login_div exists before accessing its style
        login_div.style.display = menuOpen ? "flex" : "none";
    }
      middle_div.style.display = menuOpen?"flex":"none";
    container.classList.toggle("change",menuOpen);
 
}
if (middle_div && container) {
    container.addEventListener("click", () => {
      menuOpen=!menuOpen
 updateUI()
    });
  }


}

//for preview page
function hide_show2(middle_div, container, cancel_container) {
  let menuOpen = false;

  function updateUI() {
    if (window.innerWidth >= 600) {

      middle_div.style.display = "flex";
      cancel_container.style.display = "none";
      container.classList.add("change");
    } else {

      middle_div.style.display = menuOpen ? "flex" : "none";
      cancel_container.style.display = menuOpen ? "flex" : "none";
      container.classList.toggle("change", menuOpen);
    }
  }

  window.addEventListener("resize", updateUI);

  container.addEventListener("click", () => {
    menuOpen = !menuOpen;
    updateUI();
  });


  cancel_container.addEventListener("click", () => {
    menuOpen = false;
    updateUI();
  });

  updateUI();
}

window.hide_show = hide_show;
window.hide_show2 = hide_show2;
