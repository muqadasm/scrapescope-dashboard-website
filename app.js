const products = [
  { product_id: "starving-hearts-triangular-trade-trilogy-1_990/index.html", title: "Starving Hearts (Triangular Trade Trilogy, #1)", price: "GBP 13.99", price_value: 13.99, availability: "In stock", rating: "2", detail_url: "https://books.toscrape.com/catalogue/starving-hearts-triangular-trade-trilogy-1_990/index.html", image_url: "https://books.toscrape.com/media/cache/be/f4/bef44da28c98f905a3ebec0b87be8530.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "set-me-free_988/index.html", title: "Set Me Free", price: "GBP 17.46", price_value: 17.46, availability: "In stock", rating: "5", detail_url: "https://books.toscrape.com/catalogue/set-me-free_988/index.html", image_url: "https://books.toscrape.com/media/cache/5b/88/5b88c52633f53cacf162c15f4f823153.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "the-coming-woman-a-novel-based-on-the-life-of-the-infamous-feminist-victoria-woodhull_993/index.html", title: "The Coming Woman: A Novel Based on the Life of the Infamous Feminist, Victoria Woodhull", price: "GBP 17.93", price_value: 17.93, availability: "In stock", rating: "3", detail_url: "https://books.toscrape.com/catalogue/the-coming-woman-a-novel-based-on-the-life-of-the-infamous-feminist-victoria-woodhull_993/index.html", image_url: "https://books.toscrape.com/media/cache/3d/54/3d54940e57e662c4dd1f3ff00c78cc64.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "shakespeares-sonnets_989/index.html", title: "Shakespeare's Sonnets", price: "GBP 20.66", price_value: 20.66, availability: "In stock", rating: "4", detail_url: "https://books.toscrape.com/catalogue/shakespeares-sonnets_989/index.html", image_url: "https://books.toscrape.com/media/cache/10/48/1048f63d3b5061cd2f424d20b3f9b666.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "the-boys-in-the-boat-nine-americans-and-their-epic-quest-for-gold-at-the-1936-berlin-olympics_992/index.html", title: "The Boys in the Boat: Nine Americans and Their Epic Quest for Gold at the 1936 Berlin Olympics", price: "GBP 22.60", price_value: 22.6, availability: "In stock", rating: "4", detail_url: "https://books.toscrape.com/catalogue/the-boys-in-the-boat-nine-americans-and-their-epic-quest-for-gold-at-the-1936-berlin-olympics_992/index.html", image_url: "https://books.toscrape.com/media/cache/66/88/66883b91f6804b2323c8369331cb7dd1.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "the-requiem-red_995/index.html", title: "The Requiem Red", price: "GBP 22.65", price_value: 22.65, availability: "In stock", rating: "1", detail_url: "https://books.toscrape.com/catalogue/the-requiem-red_995/index.html", image_url: "https://books.toscrape.com/media/cache/68/33/68339b4c9bc034267e1da611ab3b34f8.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "olio_984/index.html", title: "Olio", price: "GBP 23.88", price_value: 23.88, availability: "In stock", rating: "1", detail_url: "https://books.toscrape.com/catalogue/olio_984/index.html", image_url: "https://books.toscrape.com/media/cache/55/33/553310a7162dfbc2c6d19a84da0df9e1.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "the-dirty-little-secrets-of-getting-your-dream-job_994/index.html", title: "The Dirty Little Secrets of Getting Your Dream Job", price: "GBP 33.34", price_value: 33.34, availability: "In stock", rating: "4", detail_url: "https://books.toscrape.com/catalogue/the-dirty-little-secrets-of-getting-your-dream-job_994/index.html", image_url: "https://books.toscrape.com/media/cache/92/27/92274a95b7c251fea59a2b8a78275ab4.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "rip-it-up-and-start-again_986/index.html", title: "Rip it Up and Start Again", price: "GBP 35.02", price_value: 35.02, availability: "In stock", rating: "5", detail_url: "https://books.toscrape.com/catalogue/rip-it-up-and-start-again_986/index.html", image_url: "https://books.toscrape.com/media/cache/81/c4/81c4a973364e17d01f217e1188253d5e.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "mesaerion-the-best-science-fiction-stories-1800-1849_983/index.html", title: "Mesaerion: The Best Science Fiction Stories 1800-1849", price: "GBP 37.59", price_value: 37.59, availability: "In stock", rating: "1", detail_url: "https://books.toscrape.com/catalogue/mesaerion-the-best-science-fiction-stories-1800-1849_983/index.html", image_url: "https://books.toscrape.com/media/cache/09/a3/09a3aef48557576e1a85ba7efea8ecb7.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "its-only-the-himalayas_981/index.html", title: "It's Only the Himalayas", price: "GBP 45.17", price_value: 45.17, availability: "In stock", rating: "2", detail_url: "https://books.toscrape.com/catalogue/its-only-the-himalayas_981/index.html", image_url: "https://books.toscrape.com/media/cache/27/a5/27a53d0bb95bdd88288eaf66c9230d7e.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "sharp-objects_997/index.html", title: "Sharp Objects", price: "GBP 47.82", price_value: 47.82, availability: "In stock", rating: "4", detail_url: "https://books.toscrape.com/catalogue/sharp-objects_997/index.html", image_url: "https://books.toscrape.com/media/cache/32/51/3251cf3a3412f53f339e42cac2134093.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "soumission_998/index.html", title: "Soumission", price: "GBP 50.10", price_value: 50.1, availability: "In stock", rating: "1", detail_url: "https://books.toscrape.com/catalogue/soumission_998/index.html", image_url: "https://books.toscrape.com/media/cache/3e/ef/3eef99c9d9adef34639f510662022830.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "libertarianism-for-beginners_982/index.html", title: "Libertarianism for Beginners", price: "GBP 51.33", price_value: 51.33, availability: "In stock", rating: "2", detail_url: "https://books.toscrape.com/catalogue/libertarianism-for-beginners_982/index.html", image_url: "https://books.toscrape.com/media/cache/0b/bc/0bbcd0a6f4bcd81ccb1049a52736406e.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "a-light-in-the-attic_1000/index.html", title: "A Light in the Attic", price: "GBP 51.77", price_value: 51.77, availability: "In stock", rating: "3", detail_url: "https://books.toscrape.com/catalogue/a-light-in-the-attic_1000/index.html", image_url: "https://books.toscrape.com/media/cache/2c/da/2cdad67c44b002e7ead0cc35693c0e8b.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "the-black-maria_991/index.html", title: "The Black Maria", price: "GBP 52.15", price_value: 52.15, availability: "In stock", rating: "1", detail_url: "https://books.toscrape.com/catalogue/the-black-maria_991/index.html", image_url: "https://books.toscrape.com/media/cache/58/46/5846057e28022268153beff6d352b06c.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "scott-pilgrims-precious-little-life-scott-pilgrim-1_987/index.html", title: "Scott Pilgrim's Precious Little Life (Scott Pilgrim #1)", price: "GBP 52.29", price_value: 52.29, availability: "In stock", rating: "5", detail_url: "https://books.toscrape.com/catalogue/scott-pilgrims-precious-little-life-scott-pilgrim-1_987/index.html", image_url: "https://books.toscrape.com/media/cache/94/b1/94b1b8b244bce9677c2f29ccc890d4d2.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "tipping-the-velvet_999/index.html", title: "Tipping the Velvet", price: "GBP 53.74", price_value: 53.74, availability: "In stock", rating: "1", detail_url: "https://books.toscrape.com/catalogue/tipping-the-velvet_999/index.html", image_url: "https://books.toscrape.com/media/cache/26/0c/260c6ae16bce31c8f8c95daddd9f4a1c.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "sapiens-a-brief-history-of-humankind_996/index.html", title: "Sapiens: A Brief History of Humankind", price: "GBP 54.23", price_value: 54.23, availability: "In stock", rating: "5", detail_url: "https://books.toscrape.com/catalogue/sapiens-a-brief-history-of-humankind_996/index.html", image_url: "https://books.toscrape.com/media/cache/be/a5/bea5697f2534a2f86a3ef27b5a8c12a6.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" },
  { product_id: "our-band-could-be-your-life-scenes-from-the-american-indie-underground-1981-1991_985/index.html", title: "Our Band Could Be Your Life: Scenes from the American Indie Underground, 1981-1991", price: "GBP 57.25", price_value: 57.25, availability: "In stock", rating: "3", detail_url: "https://books.toscrape.com/catalogue/our-band-could-be-your-life-scenes-from-the-american-indie-underground-1981-1991_985/index.html", image_url: "https://books.toscrape.com/media/cache/54/60/54607fe8945897cdcced0044103b10b6.jpg", scraped_at: "2026-06-21T02:53:13.895172+00:00" }
];

const state = {
  search: "",
  rating: "all",
  sort: "priceAsc"
};

const currency = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP"
});

const elements = {
  totalProducts: document.querySelector("#totalProducts"),
  averagePrice: document.querySelector("#averagePrice"),
  topRating: document.querySelector("#topRating"),
  cheapestPrice: document.querySelector("#cheapestPrice"),
  updatedAt: document.querySelector("#updatedAt"),
  rows: document.querySelector("#productRows"),
  search: document.querySelector("#searchInput"),
  rating: document.querySelector("#ratingFilter"),
  sort: document.querySelector("#sortSelect"),
  canvas: document.querySelector("#priceChart"),
  spotlightImage: document.querySelector("#spotlightImage"),
  spotlightName: document.querySelector("#spotlightName"),
  spotlightMeta: document.querySelector("#spotlightMeta"),
  spotlightLink: document.querySelector("#spotlightLink"),
  downloadCsv: document.querySelector("#downloadCsv"),
  downloadJson: document.querySelector("#downloadJson")
};

function formatPrice(value) {
  return currency.format(value).replace("£", "GBP ");
}

function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();
  return products
    .filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(query);
      const matchesRating = state.rating === "all" || product.rating === state.rating;
      return matchesSearch && matchesRating;
    })
    .sort((a, b) => {
      if (state.sort === "priceDesc") return b.price_value - a.price_value;
      if (state.sort === "ratingDesc") return Number(b.rating) - Number(a.rating);
      if (state.sort === "titleAsc") return a.title.localeCompare(b.title);
      return a.price_value - b.price_value;
    });
}

function renderMetrics() {
  const total = products.length;
  const average = products.reduce((sum, item) => sum + item.price_value, 0) / total;
  const topRating = Math.max(...products.map((item) => Number(item.rating)));
  const cheapest = products.reduce((best, item) => (
    item.price_value < best.price_value ? item : best
  ), products[0]);

  elements.totalProducts.textContent = String(total);
  elements.averagePrice.textContent = formatPrice(average);
  elements.topRating.textContent = `${topRating} / 5`;
  elements.cheapestPrice.textContent = formatPrice(cheapest.price_value);
  elements.updatedAt.textContent = `Updated ${new Date(products[0].scraped_at).toLocaleString()}`;
}

function renderSpotlight() {
  const best = [...products]
    .sort((a, b) => Number(b.rating) - Number(a.rating) || a.price_value - b.price_value)[0];

  elements.spotlightImage.src = best.image_url;
  elements.spotlightImage.alt = best.title;
  elements.spotlightName.textContent = best.title;
  elements.spotlightMeta.textContent = `${formatPrice(best.price_value)} with ${best.rating}/5 rating, currently ${best.availability.toLowerCase()}.`;
  elements.spotlightLink.href = best.detail_url;
}

function renderRows() {
  const rows = getFilteredProducts();

  if (!rows.length) {
    elements.rows.innerHTML = '<tr><td class="empty" colspan="5">No matching products found.</td></tr>';
    return;
  }

  elements.rows.innerHTML = rows.map((product) => `
    <tr>
      <td>
        <div class="product-cell">
          <img src="${product.image_url}" alt="${escapeHtml(product.title)}">
          <div>
            <strong>${escapeHtml(product.title)}</strong>
            <span>${escapeHtml(product.product_id)}</span>
          </div>
        </div>
      </td>
      <td class="price">${formatPrice(product.price_value)}</td>
      <td class="rating">${product.rating} / 5</td>
      <td class="status">${product.availability}</td>
      <td><a href="${product.detail_url}" target="_blank" rel="noreferrer">Open</a></td>
    </tr>
  `).join("");
}

function renderChart() {
  const canvas = elements.canvas;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const padding = 42;
  const bands = [
    { label: "10-20", min: 10, max: 20 },
    { label: "20-30", min: 20, max: 30 },
    { label: "30-40", min: 30, max: 40 },
    { label: "40-50", min: 40, max: 50 },
    { label: "50-60", min: 50, max: 60 }
  ].map((band) => ({
    ...band,
    count: products.filter((item) => item.price_value >= band.min && item.price_value < band.max).length
  }));

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  const max = Math.max(...bands.map((band) => band.count), 1);
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  const barWidth = chartWidth / bands.length - 18;

  ctx.strokeStyle = "#d7e0e5";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding, height - padding);
  ctx.lineTo(width - padding, height - padding);
  ctx.stroke();

  bands.forEach((band, index) => {
    const x = padding + index * (chartWidth / bands.length) + 9;
    const barHeight = (band.count / max) * (chartHeight - 28);
    const y = height - padding - barHeight;
    const color = index % 2 === 0 ? "#0f766e" : "#b7791f";

    ctx.fillStyle = color;
    ctx.fillRect(x, y, barWidth, barHeight);
    ctx.fillStyle = "#172026";
    ctx.font = "700 14px Arial";
    ctx.textAlign = "center";
    ctx.fillText(String(band.count), x + barWidth / 2, y - 8);
    ctx.fillStyle = "#66737f";
    ctx.font = "12px Arial";
    ctx.fillText(`GBP ${band.label}`, x + barWidth / 2, height - 16);
  });
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[character]));
}

function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function toCsv(rows) {
  const headers = ["product_id", "title", "price", "price_value", "availability", "rating", "detail_url"];
  const body = rows.map((row) => headers.map((header) => {
    const value = String(row[header]).replaceAll('"', '""');
    return `"${value}"`;
  }).join(","));
  return [headers.join(","), ...body].join("\n");
}

function bindEvents() {
  elements.search.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderRows();
  });

  elements.rating.addEventListener("change", (event) => {
    state.rating = event.target.value;
    renderRows();
  });

  elements.sort.addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderRows();
  });

  elements.downloadCsv.addEventListener("click", () => {
    download("scrapescope-products.csv", toCsv(getFilteredProducts()), "text/csv");
  });

  elements.downloadJson.addEventListener("click", () => {
    download("scrapescope-products.json", JSON.stringify(getFilteredProducts(), null, 2), "application/json");
  });
}

function init() {
  renderMetrics();
  renderSpotlight();
  renderRows();
  renderChart();
  bindEvents();
}

init();
