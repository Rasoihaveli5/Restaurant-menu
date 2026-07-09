document.addEventListener("DOMContentLoaded", () => {

  console.log("Rasoi Haveli QR Menu Loaded");

  const btn = document.querySelector(".btn");

  btn.addEventListener("click", () => {

    document.querySelector("#menu").scrollIntoView({
      behavior: "smooth"
    });

  });

});