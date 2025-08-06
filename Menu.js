
  /*const images = document.getElementById("carousel-images");
  const total = images.children.length;
  let index = 0;

  document.querySelector(".arrow-right").addEventListener("click", () => {
    index = (index + 1) % total;
    images.style.transform = `translateX(-${index * 100}%)`;
  });

  document.querySelector(".arrow-left").addEventListener("click", () => {
    index = (index - 1 + total) % total;
    images.style.transform = `translateX(-${index * 100}%)`;
  });*/

  const images = document.getElementById("carousel-images");
  const text = document.getElementById("carousel-text");

  const descriptions = [
    "Beef topped with a crispy croquette, served with glazed vegetables, creamy potato purée, and a rich demi-glace, garnished with microgreens.",
    "Seared white fish fillet with crispy skin and black caviar, served with young vegetables, herb potato purée, and a vibrant seafood reduction..",
    "Grilled lamb chop with wild mushrooms, tortellini,polenta cake, cherry tomatoes and herb oil"
  ];

  const total = descriptions.length;
  let index = 0;

  function updateCarousel() {
    images.style.transform = `translateX(-${index * 100}%)`;
    text.style.opacity = 0;
    setTimeout(() => {
      text.textContent = descriptions[index];
      text.style.opacity = 1;
    }, 200);
  }

  document.querySelector(".arrow-right").addEventListener("click", () => {
    index = (index + 1) % total;
    updateCarousel();
  });

  document.querySelector(".arrow-left").addEventListener("click", () => {
    index = (index - 1 + total) % total;
    updateCarousel();
  });
 