let allProducts = [];

function getToken() {
  return localStorage.getItem('ss_admin_token');
}

function checkAuth() {
  if (getToken()) {
    document.getElementById('loginView').classList.add('d-none');
    document.getElementById('dashboardView').classList.remove('d-none');
    loadAdminData();
  } else {
    document.getElementById('loginView').classList.remove('d-none');
    document.getElementById('dashboardView').classList.add('d-none');
  }
}

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('adminUser').value;
  const password = document.getElementById('adminPass').value;
  const alertBox = document.getElementById('loginAlert');

  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  const data = await res.json();
  if (res.ok && data.token) {
    localStorage.setItem('ss_admin_token', data.token);
    alertBox.classList.add('d-none');
    checkAuth();
  } else {
    alertBox.textContent = data.error || 'Login failed';
    alertBox.classList.remove('d-none');
  }
});

function logoutAdmin() {
  localStorage.removeItem('ss_admin_token');
  checkAuth();
}

async function loadAdminData() {
  const prodRes = await fetch('/api/products');
  allProducts = await prodRes.json();

  const inqRes = await fetch('/api/inquiries', {
    headers: { 'x-admin-token': getToken() }
  });
  if (inqRes.status === 401) return logoutAdmin();
  const inquiries = await inqRes.json();

  document.getElementById('statTotal').textContent = allProducts.length;
  document.getElementById('statStock').textContent = allProducts.reduce((sum, p) => sum + Number(p.stock_qty || 0), 0);
  document.getElementById('statInquiries').textContent = inquiries.length;

  renderAdminTable();
  renderInquiriesTable(inquiries);
}

function renderAdminTable() {
  const query = document.getElementById('adminSearch').value.toLowerCase();
  const filtered = allProducts.filter(p =>
    p.title.toLowerCase().includes(query) ||
    p.brand.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  );

  const tbody = document.getElementById('adminProductTable');
  tbody.innerHTML = filtered.map(p => `
    <tr>
      <td class="fw-bold text-muted">#${p.id}</td>
      <td>
        <div class="d-flex align-items-center gap-2">
          <img src="${p.image_url}" alt="" style="width:48px;height:36px;object-fit:cover;border-radius:6px;" />
          <div>
            <div class="fw-bold text-dark">${p.title}</div>
            <small class="text-muted">${p.specs}</small>
          </div>
        </div>
      </td>
      <td>
        <span class="badge bg-secondary">${p.category}</span>
        <span class="badge bg-info text-dark">${p.condition_type}</span>
      </td>
      <td>
        <input type="number" id="mrp-${p.id}" class="form-control form-control-sm" value="${p.mrp}" />
      </td>
      <td>
        <input type="number" id="price-${p.id}" class="form-control form-control-sm fw-bold text-primary" value="${p.selling_price}" />
      </td>
      <td>
        <input type="number" id="stock-${p.id}" class="form-control form-control-sm" value="${p.stock_qty}" />
      </td>
      <td class="text-end text-nowrap">
        <button class="btn btn-success btn-sm me-1" onclick="updateProduct(${p.id})" title="Save Price & Stock">
          <i class="fa-solid fa-check me-1"></i> Save Price
        </button>
        <button class="btn btn-outline-danger btn-sm" onclick="deleteProduct(${p.id})" title="Delete Item">
          <i class="fa-solid fa-trash"></i>
        </button>
      </td>
    </tr>
  `).join('');
}

function renderInquiriesTable(inquiries) {
  const tbody = document.getElementById('adminInquiriesTable');
  if (!inquiries.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted py-3">No customer inquiries yet.</td></tr>`;
    return;
  }
  tbody.innerHTML = inquiries.map(i => `
    <tr>
      <td class="small">${new Date(i.created_at).toLocaleString('en-IN')}</td>
      <td class="fw-semibold">${i.customer_name}</td>
      <td><a href="tel:${i.phone}">${i.phone}</a></td>
      <td><span class="badge bg-primary">${i.product_title}</span></td>
      <td class="small">${i.message || '-'}</td>
    </tr>
  `).join('');
}

// Inline Price & Stock Update
async function updateProduct(id) {
  const mrp = document.getElementById(`mrp-${id}`).value;
  const selling_price = document.getElementById(`price-${id}`).value;
  const stock_qty = document.getElementById(`stock-${id}`).value;

  const res = await fetch(`/api/products/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-token': getToken()
    },
    body: JSON.stringify({ mrp, selling_price, stock_qty })
  });

  if (res.ok) {
    alert('Price & Stock updated successfully!');
    loadAdminData();
  } else {
    alert('Error updating item.');
  }
}

// Add New Item
document.getElementById('addItemForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    category: document.getElementById('newCategory').value,
    brand: document.getElementById('newBrand').value,
    condition_type: document.getElementById('newCondition').value,
    title: document.getElementById('newTitle').value,
    specs: document.getElementById('newSpecs').value,
    mrp: document.getElementById('newMrp').value,
    selling_price: document.getElementById('newPrice').value,
    stock_qty: document.getElementById('newStock').value,
    image_url: document.getElementById('newImage').value || undefined
  };

  const res = await fetch('/api/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-token': getToken()
    },
    body: JSON.stringify(payload)
  });

  if (res.ok) {
    e.target.reset();
    bootstrap.Modal.getInstance(document.getElementById('addItemModal')).hide();
    loadAdminData();
  } else {
    alert('Failed to add new product.');
  }
});

// Delete Item
async function deleteProduct(id) {
  if (!confirm('Are you sure you want to delete this item from SS Computers Ajmer?')) return;
  const res = await fetch(`/api/products/${id}`, {
    method: 'DELETE',
    headers: { 'x-admin-token': getToken() }
  });
  if (res.ok) {
    loadAdminData();
  } else {
    alert('Failed to delete product.');
  }
}

document.addEventListener('DOMContentLoaded', checkAuth);
