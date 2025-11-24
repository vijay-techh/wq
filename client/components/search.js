let currentFilters = {
  location: "",
  transaction_type: "Any",
  property_type: "Any",
};

export function renderSearchBar(root, onChange) {
  root.innerHTML = `
    <div class="bg-white shadow-sm rounded-xl p-4 flex flex-col gap-3 md:flex-row md:items-end">
      <div class="flex-1">
        <label class="block text-xs font-semibold text-gray-500 mb-1">
          Location
        </label>
        <input
          id="search-location"
          type="text"
          placeholder="City, area or landmark"
          class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
        />
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-500 mb-1">
          Transaction
        </label>
        <select
          id="search-txn"
          class="w-full border rounded-lg px-3 py-2 text-sm"
        >
          <option>Any</option>
          <option>Buy</option>
          <option>Rent</option>
        </select>
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-500 mb-1">
          Property Type
        </label>
        <select
          id="search-type"
          class="w-full border rounded-lg px-3 py-2 text-sm"
        >
          <option>Any</option>
          <option>House</option>
          <option>Flat</option>
          <option>Shop</option>
          <option>Site</option>
        </select>
      </div>
    </div>
  `;

  const locInput = document.getElementById("search-location");
  const txnSelect = document.getElementById("search-txn");
  const typeSelect = document.getElementById("search-type");

  const update = () => {
    currentFilters = {
      location: locInput.value || "",
      transaction_type: txnSelect.value,
      property_type: typeSelect.value,
    };
    onChange();
  };

  locInput.addEventListener("input", update);
  txnSelect.addEventListener("change", update);
  typeSelect.addEventListener("change", update);
}

export function getSearchFilters() {
  return { ...currentFilters };
}
