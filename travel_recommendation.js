const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
const resultsDiv = document.getElementById("results");

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    resultsDiv.innerHTML = "<p>Please enter a keyword (e.g., beach, temple, country).</p>";
    return;
  }
  resultsDiv.innerHTML = `<p>Searching recommendations for: <strong>${query}</strong></p>`;
});

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  resultsDiv.innerHTML = "";
});