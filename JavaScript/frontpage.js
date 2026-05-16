const modal = document.getElementById("myModal");
const modalImg = document.getElementById("img01");
const images = document.querySelectorAll(".gallery img");
const closeBtn = document.querySelector(".close");
// Loop for many images
images.forEach(function(img) {
    img.onclick = function() {
        modal.style.display = "block";
        modalImg.src = this.src;
    }
});
// Close button
closeBtn.onclick = function() {
    modal.style.display = "none";
}
// Close when clicking outside image
modal.onclick = function(e) {
    if (e.target !== modalImg) {
        modal.style.display = "none";
    }
}