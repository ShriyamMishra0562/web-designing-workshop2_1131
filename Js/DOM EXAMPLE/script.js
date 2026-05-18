// Selecting the elements from the HTML
const bottleImage = document.getElementById('bottleImage');
const changeBtn = document.getElementById('changeBtn');

// Define the two image URLs
const image1 = "https://tse1.mm.bing.net/th/id/OIP.grlIEXRODPKJDvdyBB_ykAHaHa?pid=Api&P=0&h=180";
const image2 = "https://tse4.mm.bing.net/th/id/OIP.kehtvTsYp90ugx6FscBzQgHaE8?pid=Api&P=0&h=180";

// Add a click event to the button
changeBtn.addEventListener('click', function() {
    // Check current image and swap
    if (bottleImage.src === image1) {
        bottleImage.src = image2;
    } else {
        bottleImage.src = image1;
    }
});