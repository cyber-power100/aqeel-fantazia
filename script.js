
// Select all gallery images
const galleryImages = document.querySelectorAll(".gallery-image");

// Create the image preview container
const lightbox = document.createElement("div");
lightbox.className = "lightbox";

// Create the enlarged image
const enlargedImage = document.createElement("img");
enlargedImage.className = "lightbox-image";

// Create the close button
const closeButton = document.createElement("button");
closeButton.className = "lightbox-close";
closeButton.textContent = "×";
closeButton.setAttribute("aria-label", "إغلاق الصورة");

// Add elements to the lightbox
lightbox.appendChild(closeButton);
lightbox.appendChild(enlargedImage);
document.body.appendChild(lightbox);

// Open enlarged image when clicked
galleryImages.forEach(function(image) {

    image.addEventListener("click", function() {

        enlargedImage.src = image.src;
        enlargedImage.alt = image.alt;

        lightbox.classList.add("active");

    });

});

// Close image using the close button
closeButton.addEventListener("click", function() {

    lightbox.classList.remove("active");

});

// Close image when clicking outside it
lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        lightbox.classList.remove("active");
    }

});

// Close image using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        lightbox.classList.remove("active");
    }

});
