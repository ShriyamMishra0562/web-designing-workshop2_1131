const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

toggleBtn.addEventListener('click', () => {
    // This adds 'dark-mode' if it's missing, and removes it if it's there
    body.classList.toggle('dark-mode');
});