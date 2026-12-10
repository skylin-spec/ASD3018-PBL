function toggleDiseaseDropdown() {
  const dd = document.getElementById('disease-dropdown');
  if (dd) {
    dd.classList.toggle('open');
  }
}

document.addEventListener('click', (e) => {
  const dd = document.getElementById('disease-dropdown');
  if (dd && !dd.contains(e.target)) {
    dd.classList.remove('open');
  }
});

// Fallback to placeholder box if a member's photo file isn't added yet
document.querySelectorAll('.member-photo').forEach((img) => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const placeholder = img.nextElementSibling;
    if (placeholder) {
      placeholder.classList.remove('hidden');
      placeholder.classList.add('flex');
    }
  });
});