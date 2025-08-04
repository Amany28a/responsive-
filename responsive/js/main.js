let currentIndex = 0;

function slideRight() {
  const slider = document.getElementById("slider");
  const count = slider.children.length;
  currentIndex = (currentIndex + 1) % count;
  updateSlider();
}

function slideLeft() {
  const slider = document.getElementById("slider");
  const count = slider.children.length;
  currentIndex = (currentIndex - 1 + count) % count;
  updateSlider();
}

function updateSlider() {
  const slider = document.getElementById("slider");
  slider.style.transform = `translateX(-${currentIndex * 100}%)`;
}


// setInterval(slideRight, 5000);

