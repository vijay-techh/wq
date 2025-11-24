export function renderLoader(root, text = "Loading...") {
  root.innerHTML = `
    <div class="flex items-center justify-center gap-2 text-sm text-gray-500">
      <span class="inline-block w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></span>
      <span>${text}</span>
    </div>
  `;
}

export function renderError(root, message) {
  root.innerHTML = `
    <div class="bg-red-50 text-red-700 border border-red-200 text-sm px-3 py-2 rounded-lg">
      ${message}
    </div>
  `;
}

export function clearStatus(root) {
  root.innerHTML = "";
}
