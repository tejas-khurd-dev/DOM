let btn = document.getElementById("alertBtn");
let alertBox = document.getElementById("alertBox");

btn.addEventListener("click", () => {
  setTimeout(() => {
    alertBox.style.display = "initial";
    setInterval(()=>{
      alertBox.style.display = "none";
    }, 3000);
  }, 1000);
});