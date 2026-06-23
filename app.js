/* ═══════════════════════════════════════════════════════════════════
   ParcelMover – Order Management App
═══════════════════════════════════════════════════════════════════ */

/* ─── Seed Data ─────────────────────────────────────────────────── */
const ORDERS = (() => {
  const statuses  = ['Delivered','Arrived','In Transit','Pending','Failed','Cancelled','RTV'];
  const origins   = ['Kathmandu','Lalitpur','Pokhara Hub','Chitwan Branch','Bhaktapur','Biratnagar'];
  const routes    = ['Lalitpur – Inner','Internal – Kathmandu','Imadol-Kalanki','KTM-Maharajgunj','Imadol-Koteshwor','Pokhara – Lekhnath'];
  const riders    = ['Sagar','Ram','Sameer','Kiran','Mandip','Pradeep','Bikash'];
  const remarks   = ['Fragile','None','Handle with care','Urgent','Keep dry','—'];
  const senders   = ['Abishek Thapa','Sunita Rai','Dipesh Shrestha','Anjali KC','Roshan Magar','Priya Tamang'];
  const receivers = ['Bimal Gurung','Sita Bhattarai','Ramesh Poudel','Nina Joshi','Deepak Oli','Puja Adhikari'];
  const addresses = ['Pokhara','Butwal','Lekhnath','Bardibas','Koteshwor','Birgunj','Hetauda','Dharan'];

  const rnd = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const rndNum = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  return Array.from({ length: 48 }, (_, i) => {
    const id  = 8821932 + i;
    const cod = rndNum(0, 3) === 0 ? 0 : rndNum(3, 30) * 100;
    const daysAgo = rndNum(0, 14);
    const updated = new Date(Date.now() - daysAgo * 86400000);
    return {
      id:         `TRK-${id}`,
      origin:     rnd(origins),
      sender:     { name: rnd(senders),   phone: `+977 9841${rndNum(100000,999999)}` },
      receiver:   { name: rnd(receivers), phone: `+977 9801${rndNum(100000,999999)}` },
      address:    rnd(addresses),
      route:      rnd(routes),
      finance:    { cod, charge: 129 },
      weight:     `${rndNum(1,10)} Kg`,
      status:     rnd(statuses),
      rider:      rnd(riders),
      remarks:    rnd(remarks),
      updated:    updated.toLocaleDateString('en-GB'),
      orderType:  rnd(['Standard','Express','Fragile','Bulk']),
      vendor:     rnd(['Vendor A','Vendor B','Vendor C']),
    };
  });
})();

/* ─── State ─────────────────────────────────────────────────────── */
const state = {
  orders:      [...ORDERS],
  filtered:    [...ORDERS],
  page:        1,
  pageSize:    10,
  sortCol:     null,
  sortDir:     'asc',
  activeTab:   'all',
  tableSearch: '',
  selected:    new Set(),
};

/* ─── DOM References ─────────────────────────────────────────────── */
const $  = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const tbody         = $('#orders-tbody');
const paginationBar = $('#pagination-bar');
const paginationInfo= $('#pagination-info');
const paginationPages = $('#pagination-pages');
const btnPrev       = $('#btn-prev-page');
const btnNext       = $('#btn-next-page');
const selectAll     = $('#select-all');
const tableSearch   = $('#table-search');
const filterOrigin  = $('#filter-origin-hub');
const filterRider   = $('#filter-rider-name');
const filterRoute   = $('#filter-route');
const filterDest    = $('#filter-dest-hub');
const filterStatus  = $('#filter-status');
const filterOType   = $('#filter-order-type');
const filterDate    = $('#filter-date');
const filterVendor  = $('#filter-vendor');
const filterDept    = $('#filter-dept');
const btnClear      = $('#btn-clear-filters');
const pageSize      = $('#page-size');
const drawer        = $('#order-drawer');
const drawerOverlay = $('#drawer-overlay');
const btnCloseDrawer= $('#btn-close-drawer');
const drawerTitle   = $('#drawer-title');
const drawerBody    = $('#drawer-body');

/* ─── Status → CSS class ─────────────────────────────────────────── */
function statusClass(status) {
  const map = {
    'Delivered':  'badge-delivered',
    'Arrived':    'badge-arrived',
    'In Transit': 'badge-in-transit',
    'Pending':    'badge-pending',
    'Failed':     'badge-failed',
    'Cancelled':  'badge-cancelled',
    'RTV':        'badge-rtv',
  };
  return map[status] ?? 'badge-pending';
}

/* ─── Render Table Rows ──────────────────────────────────────────── */
function renderRows() {
  const { filtered, page, pageSize: ps } = state;
  const start = (page - 1) * ps;
  const slice = filtered.slice(start, start + ps);

  if (slice.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="14">
          <div class="empty-state">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <span class="empty-state__title">No orders found</span>
            <span class="empty-state__sub">Try adjusting your filters or search query.</span>
          </div>
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = slice.map((o, idx) => {
    const checked = state.selected.has(o.id);
    return `
    <tr data-id="${o.id}" style="animation-delay:${idx * 0.02}s">
      <td class="col-check">
        <label class="checkbox-wrap" aria-label="Select order ${o.id}">
          <input type="checkbox" class="row-check" data-id="${o.id}" ${checked ? 'checked' : ''}>
          <span class="checkmark"></span>
        </label>
      </td>
      <td>
        <span class="cell-tracking" data-id="${o.id}" role="button" tabindex="0">${o.id}</span>
      </td>
      <td>${o.origin}</td>
      <td>
        <div class="cell-person">
          <span class="cell-person__name">${o.sender.name}</span>
          <span class="cell-person__phone">${o.sender.phone}</span>
        </div>
      </td>
      <td>
        <div class="cell-person">
          <span class="cell-person__name">${o.receiver.name}</span>
          <span class="cell-person__phone">${o.receiver.phone}</span>
        </div>
      </td>
      <td>${o.address}</td>
      <td style="max-width:160px; overflow:hidden; text-overflow:ellipsis;" title="${o.route}">${o.route}</td>
      <td>
        <div class="cell-finance">
          <span class="cell-finance__cod">COD: Rs ${o.finance.cod.toLocaleString()}</span>
          <span class="cell-finance__charge">D. Charge: ${o.finance.charge}</span>
        </div>
      </td>
      <td>${o.weight}</td>
      <td><span class="badge-pill ${statusClass(o.status)}">${o.status}</span></td>
      <td>${o.rider}</td>
      <td style="max-width:110px; overflow:hidden; text-overflow:ellipsis;" title="${o.remarks}">${o.remarks}</td>
      <td>${o.updated}</td>
      <td>
        <div class="row-actions">
          <button class="row-action-btn" title="View details" data-action="view" data-id="${o.id}" aria-label="View order ${o.id}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
          <button class="row-action-btn" title="Edit order" data-action="edit" data-id="${o.id}" aria-label="Edit order ${o.id}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button class="row-action-btn delete" title="Delete order" data-action="delete" data-id="${o.id}" aria-label="Delete order ${o.id}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
          </button>
        </div>
      </td>
    </tr>`;
  }).join('');

  // Re-sync select-all checkbox
  const allOnPage = slice.every(o => state.selected.has(o.id));
  selectAll.checked = allOnPage && slice.length > 0;
  selectAll.indeterminate = !allOnPage && slice.some(o => state.selected.has(o.id));
}

/* ─── Render Pagination ──────────────────────────────────────────── */
function renderPagination() {
  const total     = state.filtered.length;
  const ps        = state.pageSize;
  const totalPages= Math.max(1, Math.ceil(total / ps));
  const start     = (state.page - 1) * ps + 1;
  const end       = Math.min(state.page * ps, total);

  paginationInfo.textContent = total === 0
    ? 'No orders'
    : `Showing ${start}–${end} of ${total} orders`;

  btnPrev.disabled = state.page <= 1;
  btnNext.disabled = state.page >= totalPages;

  // Page buttons
  const pages = [];
  const ellipsis = (k) => `<span style="padding:0 4px;color:var(--clr-text-caption);font-size:12px;">&hellip;</span>`;

  const addPage = (n) => pages.push(
    `<button class="pagination__page-btn${n === state.page ? ' pagination__page-btn--active' : ''}"
       data-page="${n}" aria-label="Page ${n}" aria-current="${n === state.page ? 'page' : ''}">${n}</button>`
  );

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) addPage(i);
  } else {
    addPage(1);
    if (state.page > 3) pages.push(ellipsis());
    const s = Math.max(2, state.page - 1);
    const e = Math.min(totalPages - 1, state.page + 1);
    for (let i = s; i <= e; i++) addPage(i);
    if (state.page < totalPages - 2) pages.push(ellipsis());
    addPage(totalPages);
  }

  paginationPages.innerHTML = pages.join('');
}

/* ─── Full Render ────────────────────────────────────────────────── */
function render() {
  renderRows();
  renderPagination();
}

/* ─── Filtering ──────────────────────────────────────────────────── */
function applyFilters() {
  let result = [...ORDERS];

  // Tab filter
  if (state.activeTab !== 'all') {
    const map = {
      pickup:     ['Pending'],
      ready:      ['Arrived'],
      inprogress: ['In Transit'],
      delivered:  ['Delivered'],
      failed:     ['Failed'],
      rtv:        ['RTV'],
      cancelled:  ['Cancelled'],
    };
    const statuses = map[state.activeTab] ?? [];
    if (statuses.length) result = result.filter(o => statuses.includes(o.status));
  }

  // Table search
  if (state.tableSearch) {
    const q = state.tableSearch.toLowerCase();
    result = result.filter(o =>
      o.id.toLowerCase().includes(q) ||
      o.sender.name.toLowerCase().includes(q) ||
      o.receiver.name.toLowerCase().includes(q) ||
      o.origin.toLowerCase().includes(q) ||
      o.address.toLowerCase().includes(q)
    );
  }

  // Filter controls
  const fOrigin = filterOrigin?.value;
  const fRoute  = filterRoute?.value;
  const fStatus = filterStatus?.value;
  const fOType  = filterOType?.value;
  const fVendor = filterVendor?.value;
  const fRider  = filterRider?.value.toLowerCase().trim();

  if (fOrigin) result = result.filter(o => o.origin.toLowerCase().includes(fOrigin.toLowerCase()));
  if (fRoute)  result = result.filter(o => o.route === fRoute);
  if (fStatus) result = result.filter(o => o.status === fStatus);
  if (fOType)  result = result.filter(o => o.orderType === fOType);
  if (fVendor) result = result.filter(o => o.vendor === fVendor);
  if (fRider)  result = result.filter(o => o.rider.toLowerCase().includes(fRider));

  // Sort
  if (state.sortCol) {
    result.sort((a, b) => {
      let va = a[state.sortCol], vb = b[state.sortCol];
      if (typeof va === 'string') va = va.toLowerCase();
      if (typeof vb === 'string') vb = vb.toLowerCase();
      if (va < vb) return state.sortDir === 'asc' ? -1 : 1;
      if (va > vb) return state.sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  state.filtered = result;
  state.page = 1;
  render();
}

/* ─── Open Drawer ────────────────────────────────────────────────── */
function openDrawer(orderId) {
  const o = ORDERS.find(x => x.id === orderId);
  if (!o) return;

  drawerTitle.textContent = `Order · ${o.id}`;

  const timelines = [
    { status: 'Order Created',  time: '3 days ago – 10:00 AM',  done: true  },
    { status: 'Picked Up',      time: '3 days ago – 02:30 PM',  done: true  },
    { status: o.status,         time: 'Today – 09:15 AM',       done: true  },
    { status: 'Out for Delivery',time: 'Pending',                done: false },
  ];

  drawerBody.innerHTML = `
    <div>
      <p class="drawer__section-title">Order Info</p>
      <div class="drawer__detail-grid">
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Tracking ID</span>
          <span class="drawer__detail-value">${o.id}</span>
        </div>
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Status</span>
          <span><span class="badge-pill ${statusClass(o.status)}">${o.status}</span></span>
        </div>
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Origin</span>
          <span class="drawer__detail-value">${o.origin}</span>
        </div>
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Destination</span>
          <span class="drawer__detail-value">${o.address}</span>
        </div>
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Route</span>
          <span class="drawer__detail-value">${o.route}</span>
        </div>
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Weight</span>
          <span class="drawer__detail-value">${o.weight}</span>
        </div>
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Order Type</span>
          <span class="drawer__detail-value">${o.orderType}</span>
        </div>
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Vendor</span>
          <span class="drawer__detail-value">${o.vendor}</span>
        </div>
      </div>
    </div>

    <div>
      <p class="drawer__section-title">Sender</p>
      <div class="drawer__detail-grid">
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Name</span>
          <span class="drawer__detail-value">${o.sender.name}</span>
        </div>
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Phone</span>
          <span class="drawer__detail-value">${o.sender.phone}</span>
        </div>
      </div>
    </div>

    <div>
      <p class="drawer__section-title">Receiver</p>
      <div class="drawer__detail-grid">
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Name</span>
          <span class="drawer__detail-value">${o.receiver.name}</span>
        </div>
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Phone</span>
          <span class="drawer__detail-value">${o.receiver.phone}</span>
        </div>
      </div>
    </div>

    <div>
      <p class="drawer__section-title">Finance</p>
      <div class="drawer__detail-grid">
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">COD Amount</span>
          <span class="drawer__detail-value">Rs ${o.finance.cod.toLocaleString()}</span>
        </div>
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Delivery Charge</span>
          <span class="drawer__detail-value">Rs ${o.finance.charge}</span>
        </div>
      </div>
    </div>

    <div>
      <p class="drawer__section-title">Rider</p>
      <div class="drawer__detail-grid">
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Assigned Rider</span>
          <span class="drawer__detail-value">${o.rider}</span>
        </div>
        <div class="drawer__detail-item">
          <span class="drawer__detail-label">Remarks</span>
          <span class="drawer__detail-value">${o.remarks}</span>
        </div>
      </div>
    </div>

    <div>
      <p class="drawer__section-title">Timeline</p>
      <div class="drawer__timeline">
        ${timelines.map(t => `
          <div class="drawer__timeline-item">
            <div class="drawer__timeline-dot ${t.done ? '' : 'drawer__timeline-dot--muted'}"></div>
            <div class="drawer__timeline-content">
              <div class="drawer__timeline-status">${t.status}</div>
              <div class="drawer__timeline-time">${t.time}</div>
            </div>
          </div>`).join('')}
      </div>
    </div>
  `;

  drawer.classList.add('open');
  drawerOverlay.classList.add('open');
  drawer.removeAttribute('aria-hidden');
  drawerOverlay.removeAttribute('aria-hidden');
  btnCloseDrawer.focus();
}

function closeDrawer() {
  drawer.classList.remove('open');
  drawerOverlay.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  drawerOverlay.setAttribute('aria-hidden', 'true');
}

/* ─── Events: Table body (delegated) ────────────────────────────── */
tbody.addEventListener('click', (e) => {
  // Tracking ID click → open drawer
  const trackCell = e.target.closest('.cell-tracking');
  if (trackCell) { openDrawer(trackCell.dataset.id); return; }

  // Action buttons
  const actionBtn = e.target.closest('[data-action]');
  if (actionBtn) {
    const { action, id } = actionBtn.dataset;
    if (action === 'view')   { openDrawer(id); return; }
    if (action === 'edit')   { alert(`Edit order ${id} – coming soon!`); return; }
    if (action === 'delete') {
      if (confirm(`Delete order ${id}?`)) {
        const idx = ORDERS.findIndex(o => o.id === id);
        if (idx !== -1) ORDERS.splice(idx, 1);
        state.selected.delete(id);
        applyFilters();
      }
      return;
    }
  }

  // Row checkbox
  const rowCheck = e.target.closest('.row-check');
  if (rowCheck) {
    if (rowCheck.checked) state.selected.add(rowCheck.dataset.id);
    else state.selected.delete(rowCheck.dataset.id);
    renderRows();
  }
});

tbody.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const trackCell = e.target.closest('.cell-tracking');
    if (trackCell) { e.preventDefault(); openDrawer(trackCell.dataset.id); }
  }
});

/* ─── Select All ─────────────────────────────────────────────────── */
selectAll.addEventListener('change', () => {
  const ps    = state.pageSize;
  const start = (state.page - 1) * ps;
  const slice = state.filtered.slice(start, start + ps);
  if (selectAll.checked) slice.forEach(o => state.selected.add(o.id));
  else                   slice.forEach(o => state.selected.delete(o.id));
  renderRows();
});

/* ─── Tabs ───────────────────────────────────────────────────────── */
$$('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.tab').forEach(t => { t.classList.remove('tab--active'); t.setAttribute('aria-selected','false'); });
    btn.classList.add('tab--active');
    btn.setAttribute('aria-selected','true');
    state.activeTab = btn.dataset.tab;
    applyFilters();
  });
});

/* ─── Table search ───────────────────────────────────────────────── */
let searchTimer;
tableSearch.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.tableSearch = tableSearch.value;
    applyFilters();
  }, 220);
});

/* ─── Filter controls ────────────────────────────────────────────── */
[filterOrigin, filterRoute, filterStatus, filterOType, filterVendor, filterDept].forEach(el => {
  el?.addEventListener('change', applyFilters);
});

filterRider?.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(applyFilters, 280);
});

/* ─── Clear filters ──────────────────────────────────────────────── */
btnClear?.addEventListener('click', () => {
  [filterOrigin, filterRoute, filterStatus, filterVendor, filterDept].forEach(el => { if (el) el.value = ''; });
  if (filterOType) filterOType.value = 'Standard';
  if (filterRider) filterRider.value = '';
  if (filterDate)  filterDate.value  = '2026-05-17';
  state.tableSearch = '';
  tableSearch.value = '';
  applyFilters();
});

/* ─── Sorting ────────────────────────────────────────────────────── */
$$('.orders-table th.sortable').forEach(th => {
  th.addEventListener('click', () => {
    const col = th.dataset.col;
    if (state.sortCol === col) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
    else { state.sortCol = col; state.sortDir = 'asc'; }

    // Update icons
    $$('.sort-icon').forEach(ic => ic.classList.remove('sort-icon--asc'));
    const icon = th.querySelector('.sort-icon');
    if (icon && state.sortDir === 'desc') icon.classList.add('sort-icon--asc');

    applyFilters();
  });
});

/* ─── Pagination ─────────────────────────────────────────────────── */
btnPrev.addEventListener('click', () => { if (state.page > 1) { state.page--; render(); } });
btnNext.addEventListener('click', () => {
  const total = Math.ceil(state.filtered.length / state.pageSize);
  if (state.page < total) { state.page++; render(); }
});

paginationPages.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-page]');
  if (btn) { state.page = parseInt(btn.dataset.page); render(); }
});

pageSize?.addEventListener('change', () => {
  state.pageSize = parseInt(pageSize.value);
  state.page = 1;
  render();
});

/* ─── Drawer ─────────────────────────────────────────────────────── */
btnCloseDrawer.addEventListener('click', closeDrawer);
drawerOverlay.addEventListener('click', closeDrawer);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });

/* ─── Sidebar sections ───────────────────────────────────────────── */
$$('.sidebar__section-header').forEach(btn => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const bodyId   = btn.id.replace('toggle-', 'section-');
    const body     = document.getElementById(bodyId);
    btn.setAttribute('aria-expanded', !expanded);
    if (body) {
      if (expanded) body.setAttribute('hidden', '');
      else body.removeAttribute('hidden');
    }
  });
});

/* ─── New Order button ───────────────────────────────────────────── */
$('#btn-new-order')?.addEventListener('click', () => {
  alert('New Order flow – coming soon!');
});

$('#btn-bulk-order')?.addEventListener('click', () => {
  alert('Bulk Order flow – coming soon!');
});

$('#btn-download')?.addEventListener('click', () => {
  const headers = ['Tracking ID','Origin','Sender','Receiver','Address','Route','COD','Charge','Weight','Status','Rider','Remarks','Updated'];
  const rows    = state.filtered.map(o =>
    [o.id, o.origin, o.sender.name, o.receiver.name, o.address, o.route, o.finance.cod, o.finance.charge, o.weight, o.status, o.rider, o.remarks, o.updated]
      .map(v => `"${v}"`).join(',')
  );
  const csv  = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url  = URL.createObjectURL(blob);
  const a    = Object.assign(document.createElement('a'), { href: url, download: 'orders.csv' });
  a.click();
  URL.revokeObjectURL(url);
});

$('#btn-print')?.addEventListener('click', () => window.print());

/* ─── Global search ──────────────────────────────────────────────── */
$('#btn-global-search')?.addEventListener('click', () => {
  const q = $('#global-search')?.value.trim();
  if (!q) return;
  state.tableSearch = q;
  tableSearch.value = q;
  applyFilters();
  tableSearch.scrollIntoView({ behavior: 'smooth' });
});

$('#global-search')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') $('#btn-global-search')?.click();
});

/* ─── Init ───────────────────────────────────────────────────────── */
applyFilters();
