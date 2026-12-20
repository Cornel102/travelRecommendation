const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
const resultsDiv = document.getElementById("results");

let recommendationsData = null;

async function loadRecommendations() {
  try {
    const res = await fetch("travel_recommendation_api.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    recommendationsData = await res.json();
  } catch (err) {
    console.error(err);
    resultsDiv.innerHTML = "<p>Unable to load recommendations.</p>";
  }
}

function getMatches(rawQuery) {
  if (!recommendationsData) return [];
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  if (q.includes("beach")) return recommendationsData.beaches || [];
  if (q.includes("temple")) return recommendationsData.temples || [];
  if (q === "country" || q === "countries") {
    return (recommendationsData.countries || []).flatMap((c) => c.cities || []);
  }
  const country = (recommendationsData.countries || []).find(
    (c) => c.name.toLowerCase() === q
  );
  return country ? country.cities || [] : [];
}

function renderCards(items, query) {
  resultsDiv.style.display = "grid";
  resultsDiv.style.gridTemplateColumns = "repeat(auto-fit, minmax(260px, 1fr))";
  resultsDiv.style.gap = "16px";

  if (!items.length) {
    resultsDiv.innerHTML = `<p>No results for "${query}". Try beach, temple, or country.</p>`;
    return;
  }

  resultsDiv.innerHTML = items.map((item) => `
    <article style="border: 1px solid #d1d5db; border-radius: 6px; overflow: hidden; background: #fff;">
      <img src="${item.imageUrl}" alt="${item.name}" style="width: 100%; height: 180px; object-fit: cover; display: block;" />
      <div style="padding: 12px;">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      </div>
    </article>
  `).join("");
}

searchBtn.addEventListener("click", () => {
  const q = searchInput.value.trim();
  if (!q) {
    resultsDiv.innerHTML = "<p>Please enter a keyword (e.g., beach, temple, country).</p>";
    return;
  }
  renderCards(getMatches(q), q);
});

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  resultsDiv.innerHTML = "";
  resultsDiv.removeAttribute("style");
});

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for reaching out!");
    contactForm.reset();
  });
}

loadRecommendations();
