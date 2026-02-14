function toggleGallery() {}
    const gallery = document.getElementById('gallery');
    gallery.classList.toggle('hidden');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(section => {
    observer.observe(section);
});

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const images = document.querySelectorAll("img");
const closeBtn = document.querySelector(".close");

images.forEach(img => {
    img.addEventListener("click", function(){
        modal.style.display = "block";
        modalImg.src = this.src;
    });
});

closeBtn.onclick = function() {
    modal.style.display = "none";
}

modal.onclick = function(e){
    if(e.target !== modalImg){
        modal.style.display = "none";
    }
}
