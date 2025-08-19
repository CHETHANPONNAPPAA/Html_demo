function changeBackgroundRandom() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    let body_bg = document.querySelector('body');
    body_bg.style.cssText = `background-color:rgb(${r},${g},${b})`;
}

function toggleDarkMode() {
    const body = document.body;
    const toggleButton = document.querySelector('.toggle-mode');
    
    if (body.classList.contains('dark-mode')) {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        toggleButton.innerHTML = '☀️ Light Mode';
    } else {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        toggleButton.innerHTML = '🌙 Dark Mode';
    }
}

// Add event listener for the toggle button
document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.querySelector('.toggle-mode');
    if (toggleButton) {
        toggleButton.addEventListener('click', toggleDarkMode);
    }
});

// Add event listener for the random theme button
document.addEventListener('DOMContentLoaded', function() {
    const randomButton = document.querySelector('.theme-button');
    if (randomButton) {
        randomButton.addEventListener('click', changeBackgroundRandom);
    }
});
