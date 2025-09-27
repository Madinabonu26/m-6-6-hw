
let form = document.getElementById("loginForm");
let loginInput = document.getElementById("login");
let passwordInput = document.getElementById("password");
let button = document.querySelector(".button");

form.addEventListener("click", function(e) {
  e.preventDefault(); 
  
  let login = loginInput.value;
  let password = passwordInput.value;


  localStorage.setItem("login", login);
  localStorage.setItem("password", password);

  alert("✅ Login va parol saqlandi!");
  

    
});

  button.addEventListener("click",  function()   {
    let storedLogin = localStorage.getItem("login");
    let storedPassword = localStorage.getItem("password");
  })



