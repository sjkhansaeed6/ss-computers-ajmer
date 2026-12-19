const WHATSAPP_NUMBER = '919887432284'; // Replace with SS Computers Ajmer WhatsApp number

function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function filterByCategory(cat) {
  document.getElementById('categoryFilter').value = cat;
  loadProducts();
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

async function loadProducts() {
  const search = document.getElementById('searchInput').value;
  const category = document.getElementById('categoryFilter').value;
  const condition = document.getElementById('conditionFilter').value;

  const params = new URLSearchParams({ search, category, condition });
  const res = await fetch(`/api/products?${params.toString()}`);
  const products = await res.json();

  const grid = document.getElementById('productGrid');
  if (!products.length) {
    grid.innerHTML = `<div class="col-12 text-center py-5"><h5 class="text-muted">No matching products found in stock.</h5></div>`;
    return;
  }

  grid.innerHTML = products.map(p => {
    const discount = p.mrp > p.selling_price
      ? Math.round(((p.mrp - p.selling_price) / p.mrp) * 100)
      : 0;
    const condClass = p.condition_type === 'Brand New' ? 'bg-success text-white' : 'bg-warning text-dark';
    const waText = encodeURIComponent(`Hello SS Computers Ajmer, I am interested in: ${p.title} (${formatINR(p.selling_price)}). Is it available?`);

    return `
      <div class="col-md-6 col-lg-3">
        <div class="card h-100 product-card shadow-sm">
          <div class="product-img-wrap">
            <span class="condition-badge ${condClass}">${p.condition_type}</span>
            ${discount > 0 ? `<span class="discount-badge">${discount}% OFF</span>` : ''}
            <img src="${p.image_url}" alt="${p.title}" onerror="this.src='https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80'" />
          </div>
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <span class="badge bg-light text-primary border">${p.brand} • ${p.category}</span>
              <small class="${p.stock_qty > 0 ? 'text-success' : 'text-danger'} fw-semibold">
                ${p.stock_qty > 0 ? `In Stock (${p.stock_qty})` : 'Out of Stock'}
              </small>
            </div>
            <h6 class="fw-bold text-dark mt-1 mb-2">${p.title}</h6>
            <p class="small text-muted flex-grow-1 mb-3">${p.specs}</p>
            <div class="mb-3">
              <span class="fs-5 fw-bold text-primary">${formatINR(p.selling_price)}</span>
              ${p.mrp > p.selling_price ? `<span class="small text-muted text-decoration-line-through ms-2">${formatINR(p.mrp)}</span>` : ''}
            </div>
            <div class="d-flex gap-2">
              <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${waText}" target="_blank" class="btn btn-success btn-sm flex-grow-1 fw-semibold">
                <i class="fa-brands fa-whatsapp me-1"></i> Buy / Enquire
              </a>
              <button class="btn btn-outline-primary btn-sm" onclick="openProductInquiry('${p.title.replace(/'/g, "\'")}')">
                <i class="fa-solid fa-envelope"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function openProductInquiry(title) {
  document.getElementById('inqProduct').value = title;
  const modal = new bootstrap.Modal(document.getElementById('inquiryModal'));
  modal.show();
}

document.getElementById('inquiryForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    customer_name: document.getElementById('inqName').value,
    phone: document.getElementById('inqPhone').value,
    product_title: document.getElementById('inqProduct').value,
    message: document.getElementById('inqMsg').value
  };
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (res.ok) {
    alert('Thank you! Your inquiry has been sent to SS Computers Ajmer.');
    e.target.reset();
    bootstrap.Modal.getInstance(document.getElementById('inquiryModal')).hide();
  }
});

document.addEventListener('DOMContentLoaded', loadProducts);
