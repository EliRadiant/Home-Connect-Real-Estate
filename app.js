const searchForm = document.querySelector("#search-form");
const searchLocation = document.querySelector("#search-location");
const searchBeds = document.querySelector("#search-beds");
const homeCards = [...document.querySelectorAll(".home-card")];
const listingTabs = [...document.querySelectorAll(".listing-tab")];
const searchTabs = [...document.querySelectorAll(".search-tab")];
const resultsMessage = document.querySelector("#results-message");
const noResults = document.querySelector("#no-results");
const homesGrid = document.querySelector("#homes-grid");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

let intentFilter = "all";
let locationFilter = "all";
let minimumBeds = 0;

function updateListings() {
  let visibleCount = 0;

  for (const card of homeCards) {
    const matchesIntent = intentFilter === "all" || card.dataset.intent === intentFilter;
    const matchesLocation =
      locationFilter === "all" ||
      card.dataset.location === locationFilter ||
      (locationFilter === "Kigali" && card.dataset.location !== "Huye");
    const matchesBeds = Number(card.dataset.beds) >= minimumBeds;
    const isVisible = matchesIntent && matchesLocation && matchesBeds;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  }

  homesGrid.hidden = visibleCount === 0;
  noResults.hidden = visibleCount !== 0;
  resultsMessage.textContent =
    locationFilter !== "all" || minimumBeds > 0
      ? `${visibleCount} ${visibleCount === 1 ? "home" : "homes"} found`
      : "";
}

function setIntent(intent) {
  intentFilter = intent;
  for (const tab of listingTabs) {
    const isActive = tab.dataset.filter === intent;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-pressed", String(isActive));
  }
  for (const tab of searchTabs) {
    const isActive = tab.dataset.intent === intent;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-pressed", String(isActive));
  }
  updateListings();
}

for (const tab of listingTabs) {
  tab.addEventListener("click", () => setIntent(tab.dataset.filter));
}

for (const tab of searchTabs) {
  tab.addEventListener("click", () => setIntent(tab.dataset.intent));
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (intentFilter === "all") setIntent("buy");
  locationFilter = searchLocation.value;
  minimumBeds = searchBeds.value === "any" ? 0 : Number(searchBeds.value);
  updateListings();
  document.querySelector("#homes").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#clear-filters").addEventListener("click", () => {
  locationFilter = "all";
  minimumBeds = 0;
  searchLocation.value = "all";
  searchBeds.value = "any";
  setIntent("all");
});

for (const button of document.querySelectorAll(".save-home")) {
  button.addEventListener("click", () => {
    const isSaved = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!isSaved));
    button.setAttribute(
      "aria-label",
      `${isSaved ? "Save" : "Remove saved"} ${button.getAttribute("aria-label").replace(/^(Save|Remove saved) /, "")}`,
    );
  });
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
  mainNav.classList.toggle("is-open", !isExpanded);
});

for (const link of mainNav.querySelectorAll("a")) {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    mainNav.classList.remove("is-open");
  });
}

updateListings();
