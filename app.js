const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    body.classList.toggle('dark-mode');
    const mode = body.classList.contains('light-mode') ? 'light' : 'dark';
    localStorage.setItem('theme', mode);
});

if (localStorage.getItem('theme') === 'light') {
    body.classList.replace('dark-mode', 'light-mode');
}

const textarea = document.getElementById('confessionText');
const charCount = document.getElementById('char-count');

textarea.addEventListener('input', () => {
    const length = textarea.value.length;
    charCount.textContent = `${length} / 200`;
    if (length >= 190) {
        charCount.style.color = '#ff0000';
    } else {
        charCount.style.color = 'var(--placeholder-color)';
    }
});