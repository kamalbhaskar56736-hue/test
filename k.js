let loader = document.getElementById("loader");
let box = document.getElementById("box");

async function getData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const get = await response.json();

    loader.style.display = "none";

    get.forEach(function (item) {
      let card = document.createElement("div");
      card.innerHTML = `
      <p>UserId : ${item.userId}</p>
      <h3>${item.title}</h3>
      <p>Completed : ${item.completed}</p>
      <p>ID : ${item.id}</p>
      <hr>
     `;

      box.appendChild(card);
    });
  } catch (err) {
    console.log("error", err);
  }
}

getData();

