// Mobile Menu Toggle
document.addEventListener("DOMContentLoaded", function () {
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const mainNav = document.querySelector(".main-nav");

  mobileMenuBtn.addEventListener("click", function () {
    mainNav.classList.toggle("active");
    mobileMenuBtn.innerHTML = mainNav.classList.contains("active")
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });

        // Close mobile menu if open
        if (mainNav.classList.contains("active")) {
          mainNav.classList.remove("active");
          mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
      }
    });
  });

  // Gallery Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked button
      this.classList.add("active");

      const filterValue = this.getAttribute("data-filter");

      // Filter gallery items
      galleryItems.forEach((item) => {
        if (
          filterValue === "all" ||
          item.getAttribute("data-category") === filterValue
        ) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // Fullscreen Image Modal with Navigation
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImage");
  const captionText = document.getElementById("caption");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  // Store all gallery images and current index
  let currentImageIndex = 0;
  const galleryImages = Array.from(
    document.querySelectorAll(".gallery-item img")
  );
  const filteredImages = [];

  // When the user clicks on an image, open the modal
  galleryItems.forEach((item, index) => {
    const img = item.querySelector("img");
    img.addEventListener("click", function () {
      // Get currently visible images based on active filter
      updateFilteredImages();
      currentImageIndex = filteredImages.findIndex((i) => i.src === this.src);
      openModal(this.src, this.alt);
    });
  });

  function updateFilteredImages() {
    const activeFilter = document
      .querySelector(".filter-btn.active")
      .getAttribute("data-filter");
    filteredImages.length = 0; // Clear array

    galleryItems.forEach((item) => {
      if (
        item.style.display !== "none" &&
        (activeFilter === "all" ||
          item.getAttribute("data-category") === activeFilter)
      ) {
        filteredImages.push(item.querySelector("img"));
      }
    });
  }

  function openModal(src, alt) {
    modal.style.display = "block";
    modalImg.src = src;
    captionText.innerHTML = alt;
    updateNavButtons();
  }

  function updateNavButtons() {
    prevBtn.style.display = currentImageIndex > 0 ? "block" : "none";
    nextBtn.style.display =
      currentImageIndex < filteredImages.length - 1 ? "block" : "none";
  }

  // Navigation functions
  function navigate(direction) {
    currentImageIndex += direction;
    if (currentImageIndex < 0) currentImageIndex = 0;
    if (currentImageIndex >= filteredImages.length)
      currentImageIndex = filteredImages.length - 1;

    const img = filteredImages[currentImageIndex];
    modalImg.src = img.src;
    captionText.innerHTML = img.alt;
    updateNavButtons();
  }

  // Event listeners for navigation
  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    navigate(-1);
  });

  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    navigate(1);
  });

  // Close modal
  const span = document.getElementsByClassName("close")[0];

  span.onclick = function () {
    modal.style.display = "none";
  };

  // Also close when clicking outside the image
  modal.onclick = function (event) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  };

  // Keyboard navigation
  document.addEventListener("keydown", function (event) {
    if (modal.style.display === "block") {
      if (event.key === "Escape") {
        modal.style.display = "none";
      } else if (event.key === "ArrowLeft" && currentImageIndex > 0) {
        navigate(-1);
      } else if (
        event.key === "ArrowRight" &&
        currentImageIndex < filteredImages.length - 1
      ) {
        navigate(1);
      }
    }
  });

  // Sticky header
  window.addEventListener("scroll", function () {
    const header = document.querySelector(".header");
    if (window.scrollY > 100) {
      header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
    } else {
      header.style.boxShadow = "none";
    }
  });
});

document.querySelectorAll(".read-more-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const isExpanded = this.getAttribute("aria-expanded") === "true";
    const messageFull =
      this.closest(".leader-info").querySelector(".message-full");

    // Toggle state
    this.setAttribute("aria-expanded", !isExpanded);
    messageFull.classList.toggle("show");

    // Update button text
    const btnText = this.querySelector(".btn-text");
    btnText.textContent = isExpanded ? "Read More" : "Show Less";
  });
});

// Highlight current section in navigation
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".main-nav a");

  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.scrollY >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});
