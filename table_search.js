// for search and include table in cr wall 
// Will only change the static of the site , Will be restored to normal once refreshed 
function makeToggle(table) {
  if (table.dataset.hasToggle) return; 
  table.style.display = "none"; 
  const wrapper = document.createElement("div");

  // Button
  const btn = document.createElement("button");
  btn.innerText = "Show Table";


  const searchBox = document.createElement("input");
  searchBox.type = "text";
  searchBox.placeholder = "Search in this table...";
  searchBox.style.display = "none";
  searchBox.style.marginLeft = "10px";

  searchBox.addEventListener("input", function () {
    const query = this.value.toLowerCase();
    const rows = table.querySelectorAll("tr");

    rows.forEach((row, index) => {
      if (index === 0) return; 
      const text = row.innerText.toLowerCase();
      if (text.includes(query)) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  });

  btn.onclick = function () {
    if (table.style.display === "none") {
      table.style.display = "table";
      btn.innerText = "Hide Table";
      searchBox.style.display = "inline-block"; 
    } else {
      table.style.display = "none";
      btn.innerText = "Show Table";
      searchBox.style.display = "none"; 
    }
  };

  wrapper.appendChild(btn);
  wrapper.appendChild(searchBox);
  table.parentNode.insertBefore(wrapper, table);

  table.dataset.hasToggle = "true"; 
}

document.querySelectorAll(".table-responsive table").forEach(makeToggle);
