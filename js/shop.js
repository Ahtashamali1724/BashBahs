/* Shop page: category/price filters, sorting, search query. */

(function () {
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("category") || "";
  const initialQuery = (params.get("q") || "").toLowerCase();

  const state = {
    categories: initialCategory ? [initialCategory] : [],
    price: "all",
    sort: "featured",
    query: initialQuery,
  };

  const catFilterEl = document.getElementById("category-filters");
  catFilterEl.innerHTML = CATEGORIES.map(
    (c) => `
    <label>
      <input type="checkbox" value="${c}" ${state.categories.includes(c) ? "checked" : ""} />
      ${c}
    </label>`
  ).join("");

  function applyAndRender() {
    let list = PRODUCTS.slice();

    if (state.query) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(state.query) ||
          p.category.toLowerCase().includes(state.query) ||
          p.short.toLowerCase().includes(state.query)
      );
    }

    if (state.categories.length) {
      list = list.filter((p) => state.categories.includes(p.category));
    }

    if (state.price !== "all") {
      const [min, max] = state.price.split("-").map(Number);
      list = list.filter((p) => p.price >= min && p.price <= max);
    }

    switch (state.sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
    }

    const grid = document.getElementById("shop-grid");
    const empty = document.getElementById("empty-state");
    const count = document.getElementById("result-count");

    grid.innerHTML = list.map(productCardHTML).join("");
    empty.hidden = list.length !== 0;
    count.textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;

    const title = document.getElementById("shop-title");
    const crumb = document.getElementById("crumb");
    if (state.categories.length === 1 && !state.query) {
      title.textContent = state.categories[0];
      crumb.textContent = state.categories[0];
    } else if (state.query) {
      title.textContent = `Results for "${state.query}"`;
      crumb.textContent = "Search";
    } else {
      title.textContent = "Shop All";
      crumb.textContent = "Shop All";
    }
  }

  catFilterEl.addEventListener("change", () => {
    state.categories = Array.from(catFilterEl.querySelectorAll("input:checked")).map((i) => i.value);
    applyAndRender();
  });

  document.getElementById("price-filters").addEventListener("change", (e) => {
    state.price = e.target.value;
    applyAndRender();
  });

  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sort = e.target.value;
    applyAndRender();
  });

  document.getElementById("clear-filters").addEventListener("click", () => {
    state.categories = [];
    state.price = "all";
    state.query = "";
    catFilterEl.querySelectorAll("input").forEach((i) => (i.checked = false));
    document.querySelector('input[name="price"][value="all"]').checked = true;
    applyAndRender();
  });

  document.querySelectorAll("[data-filter-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("filters").classList.toggle("open");
    });
  });

  applyAndRender();
})();
