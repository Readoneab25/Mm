const seeMoreButton = document.getElementById('see-more');
const additionalImages = document.getElementById('additional-images');
let  imageCount = 0;
 
const images = ['1758855488952.jpg', 'graphics man.PNG'];
let isExpanded = false;
seeMoreButton.addEventListener('click', () => {
    if (imageCount < images.length) {
        const newImage = document.createElement('img');
        newImage.src = images[imageCount];
        newImage.style.width = '70vw' ;
         newImage.style.height = '80vw' ;
         newImage.style.margin = '10px';
        additionalImages.appendChild(newImage);
        imageCount++;
    } else {
        seeMoreButton.disabled = true;
        seeMoreButton.textContent = 'No more images'; 
    }
});