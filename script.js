
const transitionTime = 3000; 

let slideIndex = 0; 
let slideshowTimer; 

const monitoringSection = document.getElementById('resource-monitoring');
const monitoringContent = document.getElementById('monitoring-content');
const images = monitoringContent.querySelectorAll('.monitoring-img');

function startSlideshow() {
        images.forEach(img => {
        img.classList.remove('static-view');
        img.classList.add('slideshow-img'); 
    });

    slideIndex = 0;
    showSlides();
    slideshowTimer = setInterval(showSlides, transitionTime); 
}

function showSlides() {
    images.forEach(img => {
        img.classList.remove('slideshow-active');
        img.style.opacity = '0'; 
    });

    slideIndex++;
    if (slideIndex > images.length) {
        slideIndex = 1;
    }

    const currentImage = images[slideIndex - 1];
    currentImage.classList.add('slideshow-active');
    currentImage.style.opacity = '1';
}


monitoringSection.addEventListener('dblclick', function() {
    if (!slideshowTimer) {
        startSlideshow();
        alert('Slideshow-ul resurselor a pornit. Dublu-click din nou oprește funcția.');
    } else {
        clearInterval(slideshowTimer);
        slideshowTimer = null;
        
        images.forEach(img => {
            img.classList.remove('slideshow-img', 'slideshow-active');
            img.classList.add('static-view');
            img.style.opacity = '1';
        });
        alert('Slideshow-ul a fost oprit. S-a revenit la vizualizarea statică.');
    }
});

window.onload = function() {
    images.forEach(img => {
        img.classList.add('static-view');
    });
};