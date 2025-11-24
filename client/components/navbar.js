export function renderNavbar(root) {
  root.innerHTML = `
    <nav class="bg-blue-600 text-white">
      <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="text-xl font-extrabold tracking-tight">RENTit</span>
          <span class="text-xs bg-white/10 px-2 py-0.5 rounded-full">Beta</span>
        </div>
        <div class="flex items-center gap-4 text-sm">
          <a href="#" class="hover:underline">Buy</a>
          <a href="#" class="hover:underline">Rent</a>
          <a href="#" class="hover:underline">List Property</a>
          <button id="login-btn"
            class="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-semibold">
            Login with Google
          </button>
        </div>
      </div>
    </nav>
  `;

  const loginBtn = document.getElementById("login-btn");
  loginBtn?.addEventListener("click", () => {
    window.location.href = "http://localhost:5000/api/auth/google";
  });
}
