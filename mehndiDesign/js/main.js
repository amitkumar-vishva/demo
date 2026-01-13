const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

//    Typing Animation JS 
  const text = "Mehndi Design";
  let index = 0;
  const speed = 150;
  const typingText = document.getElementById("typingText");

  function typeEffect() {
    if (index < text.length) {
      typingText.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeEffect, speed);
    }
  }

  typeEffect();