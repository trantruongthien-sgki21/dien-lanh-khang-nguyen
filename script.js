
// =====================================
// THÔNG TIN LIÊN HỆ
// Chỉ điền số liên hệ kinh doanh được phép công khai
// =====================================

const BUSINESS_PHONE = "0989938924";
const ZALO_PHONE = "0989938924";

// =====================================
// MENU ĐIỀU HƯỚNG TRÊN ĐIỆN THOẠI
// =====================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// =====================================
// TỰ ĐỘNG CẬP NHẬT NĂM Ở FOOTER
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// =====================================
// CẤU HÌNH NÚT GỌI ĐIỆN VÀ ZALO
// =====================================

const callButtons = [
  document.getElementById("contactCall"),
  document.getElementById("floatingCall")
];

const zaloButtons = [
  document.getElementById("contactZalo"),
  document.getElementById("floatingZalo")
];

if (BUSINESS_PHONE.trim() !== "") {
  callButtons.forEach(button => {
    if (button) {
      button.href = `tel:${BUSINESS_PHONE}`;
    }
  });
} else {
  callButtons.forEach(button => {
    if (button) button.href = "#contact";
  });
}

if (ZALO_PHONE.trim() !== "") {
  zaloButtons.forEach(button => {
    if (button) {
      button.href = `https://zalo.me/${ZALO_PHONE}`;
      button.target = "_blank";
      button.rel = "noopener noreferrer";
    }
  });
} else {
  zaloButtons.forEach(button => {
    if (button) button.href = "#contact";
  });
}

// =====================================
// HIỆU ỨNG HIỆN NỘI DUNG KHI CUỘN
// =====================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}

// =====================================
// NÚT LÊN ĐẦU TRANG
// =====================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 450) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
