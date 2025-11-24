// app.js (ES modules)

import { renderNavbar } from "./components/navbar.js";
import { renderSearchBar, getSearchFilters } from "./components/search.js";
import { renderListingCard } from "./components/card.js";
import { renderLoader, clearStatus, renderError } from "./components/loader.js";

const API_BASE = "http://localhost:5000/api";

const navbarRoot = document.getElementById("navbar-root");
const searchRoot = document.getElementById("search-root");
const listingsRoot = document.getElementById("listings-root");
const statusRoot = document.getElementById("status-root");

let allListings = [];

// Initialize UI
renderNavbar(navbarRoot);
renderSearchBar(searchRoot, handleSearchChange);

// Initial fetch
fetchListings();

async function fetchListings() {
  clearStatus(statusRoot);
  listingsRoot.innerHTML = "";
  renderLoader(statusRoot, "Loading listings...");

  try {
    const res = await fetch(`${API_BASE}/listings`);
    if (!res.ok) throw new Error("Failed to fetch listings");
    const data = await res.json();
    allListings = data;
    clearStatus(statusRoot);
    renderListings(data);
  } catch (err) {
    console.error(err);
    renderError(statusRoot, "Could not load listings. Please try again.");
  }
}

function renderListings(listings) {
  listingsRoot.innerHTML = "";
  if (!listings.length) {
    listingsRoot.innerHTML =
      `<p class="col-span-full text-center text-gray-500">No properties found.</p>`;
    return;
  }

  listings.forEach((listing) => {
    const cardHtml = renderListingCard(listing);
    const wrapper = document.createElement("div");
    wrapper.innerHTML = cardHtml.trim();
    listingsRoot.appendChild(wrapper.firstChild);
  });
}

function handleSearchChange() {
  const filters = getSearchFilters();
  const filtered = allListings.filter((item) => {
    const matchesLocation = item.location
      .toLowerCase()
      .includes(filters.location.toLowerCase());

    const matchesType =
      filters.property_type === "Any" ||
      item.property_type === filters.property_type;

    const matchesTxn =
      filters.transaction_type === "Any" ||
      item.transaction_type === filters.transaction_type;

    return matchesLocation && matchesType && matchesTxn;
  });

  renderListings(filtered);
}
