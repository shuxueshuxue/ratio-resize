"use strict";

const form = document.querySelector("#resize-form");
const fields = [
  { element: document.querySelector("#original-width"), label: "Original width" },
  { element: document.querySelector("#original-height"), label: "Original height" },
  { element: document.querySelector("#target-width"), label: "Target width" }
];
const feedback = document.querySelector("#feedback");
const result = document.querySelector("#result");
const initialMessage = "Enter the original width, original height, and target width.";
let submitted = false;

function calculate() {
  result.hidden = true;
  const errors = [];
  const values = fields.map(({ element, label }) => {
    const raw = element.value.trim();
    const value = Number(raw);
    let error = "";
    if (!raw) error = label + " is required.";
    else if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) ||
             !Number.isFinite(value) || value <= 0) {
      error = label + " must be a positive number in pixels.";
    } else if (value > Number.MAX_SAFE_INTEGER) {
      error = label + " is too large. Enter a smaller number.";
    }
    if (error) element.setAttribute("aria-invalid", "true");
    else element.removeAttribute("aria-invalid");
    if (error) errors.push(error);
    return value;
  });
  if (errors.length) {
    feedback.textContent = errors.join(" ");
    return;
  }
  const [width, height, target] = values;
  const exact = target * (height / width);
  const rounded = Math.round(exact);
  if (!Number.isSafeInteger(rounded) || rounded < 0) {
    feedback.textContent = "The calculated height is too large. Use smaller dimensions.";
    return;
  }
  document.querySelector("#result-height").textContent = rounded + " px";
  document.querySelector("#dimensions").textContent = target + " × " + rounded + " px";
  const scale = (target / width * 100).toLocaleString(undefined, { maximumFractionDigits: 2 });
  document.querySelector("#scale").textContent = "Scale: " + scale + "% of original width";
  document.querySelector("#calculation").textContent =
    height + " × (" + target + " ÷ " + width + "), rounded to the nearest pixel.";
  feedback.textContent = rounded === 0
    ? "This rounds to 0 px. Increase the target width for a usable image height."
    : "Ready — use these dimensions for your slide.";
  result.hidden = false;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  submitted = true;
  calculate();
});
form.addEventListener("input", () => {
  if (submitted) calculate();
});
form.addEventListener("reset", () => {
  submitted = false;
  result.hidden = true;
  feedback.textContent = initialMessage;
  fields.forEach(({ element }) => element.removeAttribute("aria-invalid"));
});
