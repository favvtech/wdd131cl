// scripts/review.js

// 1. Review Submission Counter with localStorage
const counterDisplay = document.querySelector("#review-counter");

let reviewCount = Number(localStorage.getItem("reviewCount-ls")) || 0;
reviewCount++;
localStorage.setItem("reviewCount-ls", reviewCount);

if (counterDisplay) {
  counterDisplay.textContent = reviewCount;
}

// 2. Dynamic Footer Copyright Year & Last Modified Date
const currentYearSpan = document.querySelector("#currentyear");
if (currentYearSpan) {
  currentYearSpan.textContent = new Date().getFullYear();
}

const lastModifiedParagraph = document.querySelector("#lastModified");
if (lastModifiedParagraph) {
  lastModifiedParagraph.textContent = `Last Modification: ${document.lastModified}`;
}
