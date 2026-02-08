function nextPage() {
  window.location.href = "reasons.html";
}

function goPoem() {
  window.location.href = "poem.html";
}

function goFinal() {
  window.location.href = "final.html";
}

// Intro flow: startIntro hides overlay, shows images one-by-one, then goes to poem
function startIntro() {
  const overlay = document.getElementById("introOverlay");
  const slider = document.getElementById("introSlider");
  const slides = document.querySelectorAll(".intro-slide");
  if (overlay) overlay.style.display = "none";
  if (slider) slider.style.display = "block";

  let i = 0;
  if (slides.length > 0) {
    slides.forEach((s) => s.classList.remove("active"));
    slides[0].classList.add("active");

    const t = setInterval(() => {
      slides[i].classList.remove("active");
      i++;
      if (i >= slides.length) {
        clearInterval(t);
        // small pause then go to poem
        setTimeout(() => {
          goPoem();
        }, 700);
      } else {
        slides[i].classList.add("active");
      }
    }, 2000);
  } else {
    // fallback
    setTimeout(() => {
      goPoem();
    }, 700);
  }
}

/* Image slider */
let slides = document.querySelectorAll(".slide");
let index = 0;

if (slides.length > 0) {
  setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
  }, 3000);
}
