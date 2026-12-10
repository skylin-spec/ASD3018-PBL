// Dropdown toggle for navigation menu
function toggleDiseaseDropdown() {
  const dropdown = document.getElementById("disease-dropdown");
  if (!dropdown) return;

  const menu = dropdown.querySelector(".dropdown-menu");
  const button = dropdown.querySelector("button[aria-expanded]");
  if (!menu) return;

  const isOpen = menu.classList.toggle("is-open");
  if (button) {
    button.setAttribute("aria-expanded", String(isOpen));
  }
}

// Close dropdown when clicking outside
document.addEventListener("click", function (event) {
  const dropdown = document.getElementById("disease-dropdown");
  if (!dropdown) return;

  if (!dropdown.contains(event.target)) {
    const menu = dropdown.querySelector(".dropdown-menu");
    const button = dropdown.querySelector("button[aria-expanded]");
    if (menu) menu.classList.remove("is-open");
    if (button) button.setAttribute("aria-expanded", "false");
  }
});

// Interactive Seesaw: Normal Defense Balance vs. Gastric Ulcer Imbalance
function setBalanceState(state) {
  const beam = document.getElementById("balance-beam-group");
  const caption = document.getElementById("balance-caption");
  const btnBalanced = document.getElementById("btn-state-balanced");
  const btnImbalanced = document.getElementById("btn-state-imbalanced");

  if (!beam || !caption || !btnBalanced || !btnImbalanced) return;

  if (state === "balanced") {
    // Tilt toward Mucosal Defense (positive rotation clockwise)
    beam.style.transform = "rotate(10deg)";
    caption.textContent =
      "🛡️ Balanced! Mucosal mucus & bicarbonate defenses keep aggressive acid in check.";
    caption.className = "text-xs sm:text-sm font-bold text-emerald-800 mt-2";

    btnBalanced.classList.add("tab-btn-active");
    btnImbalanced.classList.remove("tab-btn-active");
  } else {
    // Tilt toward Aggressive Factors (negative rotation counter-clockwise)
    beam.style.transform = "rotate(-13deg)";
    caption.textContent =
      "⚠️ Imbalance! Aggressive factors overwhelm the gastric mucosal defense mechanism, damaging mucosa and irritating gastric muscles.";
    caption.className = "text-xs sm:text-sm font-bold text-rose-800 mt-2";

    btnImbalanced.classList.add("tab-btn-active");
    btnBalanced.classList.remove("tab-btn-active");
  }
}

// Interactive Proton Pump (H+/K+-ATPase) Block Toggle
let isOmeprazoleBlocked = false;

function toggleOmeprazoleBlock() {
  isOmeprazoleBlocked = !isOmeprazoleBlocked;

  const shield = document.getElementById("omeprazole-shield");
  const acidIons = document.getElementById("active-acid-ions");
  const phLabel = document.getElementById("lumen-ph-label");
  const toggleBtn = document.getElementById("btn-toggle-ppi");

  if (shield) {
    shield.style.opacity = isOmeprazoleBlocked ? "1" : "0";
  }

  if (acidIons) {
    acidIons.style.opacity = isOmeprazoleBlocked ? "0.2" : "1";
  }

  if (phLabel) {
    if (isOmeprazoleBlocked) {
      phLabel.textContent =
        "Status: H⁺ secretion blocked → Acid drops & mucosa can heal";
      phLabel.setAttribute("fill", "#065f46");
    } else {
      phLabel.textContent =
        "Status: Excess HCl secretion → Low pH damages mucosa";
      phLabel.setAttribute("fill", "#be123c");
    }
  }

  if (toggleBtn) {
    toggleBtn.textContent = isOmeprazoleBlocked
      ? "↩️ Release Omeprazole Block"
      : "💊 Activate Omeprazole Block";
  }
}

// Highlight Step 0-3 in Omeprazole Step-by-Step Mechanism
function highlightDrugStep(stepIndex) {
  const steps = document.querySelectorAll(".drug-step-box");
  steps.forEach((el, idx) => {
    el.classList.toggle("step-card-active", idx === stepIndex);
  });

  // Sync proton pump state: steps 2 & 3 (0-indexed 2 and 3) show the PPI block
  const shouldBlock = stepIndex >= 2;
  if (isOmeprazoleBlocked !== shouldBlock) {
    toggleOmeprazoleBlock();
  }
}

// Initialize default visual states on load
document.addEventListener("DOMContentLoaded", function () {
  setBalanceState("imbalanced");
  highlightDrugStep(0);

  const shield = document.getElementById("omeprazole-shield");
  if (shield) {
    shield.style.opacity = "0";
  }
});