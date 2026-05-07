 // VIDEO
const playBtn = document.getElementById("playBtn");
const video = document.getElementById("video");

if (playBtn && video) {
  playBtn.onclick = () => {
    video.style.display = "block";
    playBtn.style.display = "none";
    document.querySelector(".preview").style.display = "none";
    video.play();
  };
}


// ACCOUNT PANEL
const btn = document.getElementById("accountBtn");
const panel = document.getElementById("accountPanel");

if (btn && panel) {
  btn.addEventListener("click", () => {
    panel.classList.toggle("active");
    btn.classList.toggle("active");
  });

  panel.addEventListener("click", (e) => {
    if (e.target === panel) {
      panel.classList.remove("active");
      btn.classList.remove("active");
    }
  });
}


// CONTACT MODAL
const contactBtn = document.getElementById("contactBtn");
const contactModal = document.getElementById("contactModal");

if (contactBtn && contactModal) {
  contactBtn.addEventListener("click", () => {
    contactModal.classList.add("active");
  });

  contactModal.addEventListener("click", (e) => {
    if (e.target === contactModal) {
      contactModal.classList.remove("active");
    }
  });
}


// SOCIAL MODAL
const openSocial = document.getElementById("openSocial");
const socialModal = document.getElementById("socialModal");
const backBtn = document.getElementById("backToContact");

if (openSocial && socialModal && contactModal) {
  openSocial.addEventListener("click", () => {
    contactModal.classList.remove("active");
    socialModal.classList.add("active");
  });
}

if (backBtn && socialModal && contactModal) {
  backBtn.addEventListener("click", () => {
    socialModal.classList.remove("active");
    contactModal.classList.add("active");
  });
}

if (socialModal) {
  socialModal.addEventListener("click", (e) => {
    if (e.target === socialModal) {
      socialModal.classList.remove("active");
    }
  });
}


// ERROR MODAL

const errorModal = document.getElementById("errorModal");
const filterButtons = document.querySelectorAll(".explore-filter button");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    errorModal.classList.add("active");

    // 2 sekunddan keyin yopiladi
    setTimeout(() => {
      errorModal.classList.remove("active");
    }, 2000);
  });
});

// tashqariga bosilganda yopiladi
errorModal.addEventListener("click", (e) => {
  if (e.target === errorModal) {
    errorModal.classList.remove("active");
  }
});