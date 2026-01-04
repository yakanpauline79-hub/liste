const search = document.getElementById("search");
const list = document.getElementById("list");
const addBtn = document.getElementById("addBtn");

// Filtrage
search.addEventListener("input", () => {
  const value = search.value.toLowerCase();
  const items = list.querySelectorAll("li");

  items.forEach(item => {
    const name = item.querySelector(".name").textContent.toLowerCase();
    item.style.display = name.includes(value) ? "flex" : "none";
  });
});

// Ajouter
addBtn.addEventListener("click", () => {
  if (search.value.trim() === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span class="name">${search.value}</span>
    <span class="delete">✖</span>
  `;
  list.appendChild(li);
  search.value = "";
});

const note =[10,9,16,12,4,6]
let notemax = 0
for(let i=0;i<note.length;i++ ){
  if (note[i]>notemax);{ 
    notemax = notes[i];
    console.log(notemax)
  }
}
