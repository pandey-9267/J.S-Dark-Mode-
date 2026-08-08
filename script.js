const body = document.body;

const title = document.querySelector("#title");

const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {

  body.classList.toggle("dark");

  if(body.classList.contains("dark")) {
    
    title.innerText = "🌙 Dark Mode";
    
    btn.innerText = "Light Mode";

  } 
  
  else {

    title.innerText = "☀️ Light Mode";

    btn.innerText = "Dark Mode";

  }
});
