export function renderListingCard(item) {
  const img = item.image_url || "https://via.placeholder.com/400x250?text=RENTit";
  const priceLabel =
    item.transaction_type === "Rent"
      ? `₹ ${item.price} / month`
      : `₹ ${item.price}`;

  return `
    <article class="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <img src="${img}" alt="${item.title}"
           class="h-40 w-full object-cover">
      <div class="p-4 flex flex-col flex-1">
        <h2 class="font-semibold text-lg mb-1 line-clamp-1">${item.title}</h2>
        <p class="text-sm text-gray-500 mb-1">${item.location}</p>
        <p class="text-sm text-gray-600 mb-2">
          ${item.property_type} • ${item.transaction_type}
        </p>
        <p class="text-blue-600 font-bold mb-3">${priceLabel}</p>
        <div class="mt-auto flex justify-between items-center text-xs text-gray-500">
          <span>${item.area_sqft} sq.ft</span>
          <button class="text-blue-600 font-semibold hover:underline text-xs">
            View Details
          </button>
        </div>
      </div>
    </article>
  `;
}
