const productCards = [...document.querySelectorAll(".product-card")];
const categoryButtons = [...document.querySelectorAll(".category-card")];
const searchInput = document.querySelector("#productSearch");
const countLabel = document.querySelector("#productCount");
const emptyState = document.querySelector("#emptyState");
const countrySelect = document.querySelector("#countrySelect");
const toast = document.querySelector("#toast");
let selectedCategory = "all";
let toastTimeout;

document.querySelector("#dashboardDate").textContent = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date()).toLocaleUpperCase("fr-FR");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function updateProducts() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("fr");
  let visibleCount = 0;

  productCards.forEach((card) => {
    const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
    const matchesSearch = !searchTerm || `${card.dataset.search} ${card.querySelector("h3").textContent}`.toLocaleLowerCase("fr").includes(searchTerm);
    const isVisible = matchesCategory && matchesSearch;
    card.hidden = !isVisible;
    visibleCount += Number(isVisible);
  });

  emptyState.hidden = visibleCount > 0;
  countLabel.textContent = searchTerm
    ? `${visibleCount} résultat${visibleCount > 1 ? "s" : ""} pour « ${searchInput.value.trim()} »`
    : selectedCategory === "all"
      ? "Nos coups de cœur"
      : `${visibleCount} produit${visibleCount > 1 ? "s" : ""} dans ${selectedCategory}`;
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    categoryButtons.forEach((item) => item.classList.toggle("selected", item === button));
    updateProducts();
  });
});

searchInput.addEventListener("input", updateProducts);

countrySelect.addEventListener("change", () => {
  const isHaiti = countrySelect.value === "ht";
  document.querySelector(".country-flag").textContent = isHaiti ? "🇭🇹" : "🇩🇴";
  document.querySelectorAll(".price").forEach((price) => {
    price.textContent = isHaiti ? price.dataset.ht : price.dataset.do;
  });
});

document.querySelectorAll(".favorite-button").forEach((button) => {
  button.addEventListener("click", () => {
    const isFavorite = button.classList.toggle("is-favorite");
    button.textContent = isFavorite ? "♥" : "♡";
    const productName = button.closest(".product-card").querySelector("h3").textContent;
    showToast(isFavorite ? `${productName} ajouté à vos favoris` : `${productName} retiré de vos favoris`);
  });
});

document.querySelectorAll(".icon-button").forEach((button) => {
  button.addEventListener("click", () => showToast("Votre panier est vide pour le moment."));
});

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    const showDashboard = button.dataset.view === "dashboard";
    document.querySelector("#marketplaceView").hidden = showDashboard;
    document.querySelector("#dashboardView").hidden = !showDashboard;
    document.querySelector(".site-footer").hidden = showDashboard;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

document.querySelector("#showAllProducts").addEventListener("click", () => {
  selectedCategory = "all";
  searchInput.value = "";
  categoryButtons.forEach((button) => button.classList.toggle("selected", button.dataset.category === "all"));
  updateProducts();
});

document.querySelector("#newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const emailInput = document.querySelector("#newsletterEmail");
  document.querySelector("#newsletterMessage").textContent = "Merci ! Vous voilà dans la boucle.";
  emailInput.value = "";
});

document.querySelector("#addProductButton").addEventListener("click", () => {
  showToast("La gestion des produits sera bientôt disponible.");
});

document.querySelector(".dashboard-tip button").addEventListener("click", (event) => {
  event.currentTarget.closest(".dashboard-tip").remove();
});

const menuButton = document.querySelector(".menu-button");
menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  document.querySelector(".main-nav").classList.toggle("open", !isOpen);
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    updateProducts();
    searchInput.blur();
  }
});

updateProducts();
