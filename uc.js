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

let currentMesStep = 0;

function highlightMesalazineStep(stepIndex) {
  currentMesStep = stepIndex;
  const boxes = document.querySelectorAll('.mes-step-box');
  boxes.forEach((box, idx) => {
    box.classList.toggle('mes-step-active', idx === stepIndex);
  });
}

function cycleMesalazineStep() {
  const nextStep = (currentMesStep + 1) % 4;
  highlightMesalazineStep(nextStep);
}

// Show clean placeholder box if an image hasn't been added to ./ASSET/ yet
document.querySelectorAll('.uc-photo').forEach((img) => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const placeholder = img.nextElementSibling;
    if (placeholder) {
      placeholder.classList.remove('hidden');
      placeholder.classList.add('flex');
    }
  });
});

function openDrugLightbox(src, caption) {
  const modal = document.getElementById('drug-lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  if (!modal || !img || !cap) return;

  img.src = src;
  cap.textContent = caption;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeDrugLightbox() {
  const modal = document.getElementById('drug-lightbox');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

document.getElementById('drug-lightbox')?.addEventListener('click', (e) => {
  if (e.target.id === 'drug-lightbox') {
    closeDrugLightbox();
  }
});