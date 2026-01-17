const forms = [
  {
    id: "s1a",
    code: "S1a-HKD",
    title: "SỔ DOANH THU BÁN HÀNG HÓA, DỊCH VỤ",
    columns: [
      { key: "ngayThang", label: "Ngày, tháng (A)" },
      { key: "dienGiai", label: "Diễn giải (B)" },
      { key: "soTien", label: "Số tiền (1)" },
    ],
    headerRows: [
      [
        { text: "Ngày tháng", rowspan: 1 },
        { text: "Diễn giải", rowspan: 1 },
        { text: "Số tiền", rowspan: 1 },
        { text: "Hành động", rowspan: 2, className: "no-print" },
      ],
      [
        { text: "A" },
        { text: "B" },
        { text: "1" },
      ],
    ],
  },
  {
    id: "s2a",
    code: "S2a-HKD",
    title: "SỔ DOANH THU BÁN HÀNG HÓA, DỊCH VỤ",
    columns: [
      { key: "soHieu", label: "Số hiệu" },
      { key: "ngayThang", label: "Ngày, tháng" },
      { key: "dienGiai", label: "Diễn giải" },
      { key: "soTien", label: "Số tiền" },
    ],
    headerRows: [
      [
        { text: "Chứng từ", colspan: 2 },
        { text: "Diễn giải", rowspan: 2 },
        { text: "Số tiền", rowspan: 2 },
        { text: "Hành động", rowspan: 2, className: "no-print" },
      ],
      [
        { text: "Số hiệu" },
        { text: "Ngày, tháng" },
      ],
    ],
  },
  {
    id: "s2b",
    code: "S2b-HKD",
    title: "SỔ DOANH THU BÁN HÀNG HÓA, DỊCH VỤ",
    columns: [
      { key: "soHieu", label: "Số hiệu" },
      { key: "ngayThang", label: "Ngày, tháng" },
      { key: "dienGiai", label: "Diễn giải" },
      { key: "soTien", label: "Số tiền" },
    ],
    headerRows: [
      [
        { text: "Chứng từ", colspan: 2 },
        { text: "Diễn giải", rowspan: 2 },
        { text: "Số tiền", rowspan: 2 },
        { text: "Hành động", rowspan: 2, className: "no-print" },
      ],
      [
        { text: "Số hiệu" },
        { text: "Ngày, tháng" },
      ],
    ],
  },
  {
    id: "s2c",
    code: "S2c-HKD",
    title: "SỔ CHI TIẾT DOANH THU, CHI PHÍ",
    columns: [
      { key: "soHieu", label: "Số hiệu" },
      { key: "ngayThang", label: "Ngày, tháng" },
      { key: "dienGiai", label: "Diễn giải" },
      { key: "soTien", label: "Số tiền" },
    ],
    headerRows: [
      [
        { text: "Chứng từ", colspan: 2 },
        { text: "Diễn giải", rowspan: 2 },
        { text: "Số tiền", rowspan: 2 },
        { text: "Hành động", rowspan: 2, className: "no-print" },
      ],
      [
        { text: "Số hiệu" },
        { text: "Ngày, tháng" },
      ],
    ],
  },
  {
    id: "s2d",
    code: "S2d-HKD",
    title: "SỔ CHI TIẾT VẬT LIỆU, DỤNG CỤ, SẢN PHẨM, HÀNG HÓA",
    columns: [
      { key: "soHieu", label: "Số hiệu" },
      { key: "ngayThang", label: "Ngày, tháng" },
      { key: "dienGiai", label: "Diễn giải" },
      { key: "donVi", label: "Đơn vị tính" },
      { key: "donGia", label: "Đơn giá" },
      { key: "nhapSoLuong", label: "Nhập - Số lượng" },
      { key: "nhapThanhTien", label: "Nhập - Thành tiền" },
      { key: "xuatSoLuong", label: "Xuất - Số lượng" },
      { key: "xuatThanhTien", label: "Xuất - Thành tiền" },
      { key: "tonSoLuong", label: "Tồn - Số lượng" },
      { key: "tonThanhTien", label: "Tồn - Thành tiền" },
      { key: "ghiChu", label: "Ghi chú" },
    ],
    headerRows: [
      [
        { text: "Chứng từ", colspan: 2 },
        { text: "Diễn giải", rowspan: 2 },
        { text: "Đơn vị tính", rowspan: 2 },
        { text: "Đơn giá", rowspan: 2 },
        { text: "Nhập", colspan: 2 },
        { text: "Xuất", colspan: 2 },
        { text: "Tồn", colspan: 2 },
        { text: "Ghi chú", rowspan: 2 },
        { text: "Hành động", rowspan: 2, className: "no-print" },
      ],
      [
        { text: "Số hiệu" },
        { text: "Ngày, tháng" },
        { text: "Số lượng" },
        { text: "Thành tiền" },
        { text: "Số lượng" },
        { text: "Thành tiền" },
        { text: "Số lượng" },
        { text: "Thành tiền" },
      ],
    ],
  },
  {
    id: "s2e",
    code: "S2e-HKD",
    title: "SỔ CHI TIẾT TIỀN",
    columns: [
      { key: "soHieu", label: "Số hiệu" },
      { key: "ngayThang", label: "Ngày, tháng" },
      { key: "dienGiai", label: "Diễn giải" },
      { key: "thu", label: "Thu/Gửi vào" },
      { key: "chi", label: "Chi/Rút ra" },
    ],
    headerRows: [
      [
        { text: "Chứng từ", colspan: 2 },
        { text: "Diễn giải", rowspan: 2 },
        { text: "Số tiền", colspan: 2 },
        { text: "Hành động", rowspan: 2, className: "no-print" },
      ],
      [
        { text: "Số hiệu" },
        { text: "Ngày, tháng" },
        { text: "Thu/Gửi vào" },
        { text: "Chi/Rút ra" },
      ],
    ],
  },
  {
    id: "congNo",
    code: "Công nợ",
    title: "SỔ THEO DÕI CÔNG NỢ",
    columns: [
      { key: "ngayThang", label: "Ngày" },
      { key: "soHieu", label: "Số CT" },
      { key: "doiTuong", label: "Đối tượng" },
      { key: "dienGiai", label: "Nội dung" },
      { key: "psTang", label: "PS Tăng (Nợ)" },
      { key: "psGiam", label: "PS Giảm (Trả)" },
      { key: "soDu", label: "Số dư" },
    ],
    headerRows: [
      [
        { text: "Ngày", rowspan: 2 },
        { text: "Số CT", rowspan: 2 },
        { text: "Đối tượng", rowspan: 2 },
        { text: "Nội dung", rowspan: 2 },
        { text: "Phát sinh", colspan: 2 },
        { text: "Số dư", rowspan: 2 },
        { text: "Hành động", rowspan: 2, className: "no-print" },
      ],
      [
        { text: "Tăng (Nợ)" },
        { text: "Giảm (Trả)" },
      ],
    ],
  },
];

const state = {
  fields: {
    businessName: "",
    address: "",
    taxId: "",
    location: "",
    period: "",
    unit: "",
  },
  rows: {}, // Stores rows for each form id: { s2a: [], s2b: [], ... }
  filters: {
    search: "",
    dateFrom: "",
    dateTo: "",
  }
};

const globalState = {
  profiles: [], // { id, name }
  currentProfileId: null
};

async function saveState() {
  if (!globalState.currentProfileId) return;
  try {
    await fetch(`/api/profile/${globalState.currentProfileId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state)
    });
    await saveGlobal();
  } catch (e) { console.error("Error saving state:", e); }
}

async function saveGlobal() {
  try {
    await fetch('/api/global', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(globalState)
    });
  } catch (e) { console.error("Error saving global state:", e); }
}

async function loadState() {
  try {
    // 1. Load Global State from API
    const globalRes = await fetch('/api/global');
    const savedGlobal = await globalRes.json();

    if (savedGlobal) {
      Object.assign(globalState, savedGlobal);
    } else {
      // Check for migration if DB empty
      if (localStorage.getItem("S2_HKD_GLOBAL")) {
        await migrateFromLocalStorage();
      } else {
        // Initialize if truly empty
        const defaultId = generateId();
        globalState.profiles.push({ id: defaultId, name: "Hộ kinh doanh mặc định" });
        globalState.currentProfileId = defaultId;
        await saveGlobal();
      }
    }

    // 2. Clear state before loading profile
    state.fields = { businessName: "", address: "", taxId: "", location: "", period: "", unit: "" };
    state.rows = {};

    // 3. Load Current Profile Data from API
    if (globalState.currentProfileId) {
      const dataRes = await fetch(`/api/profile/${globalState.currentProfileId}`);
      const savedData = await dataRes.json();
      if (savedData) {
        Object.assign(state, savedData);
      }
    }

    // 4. Update UI
    fieldBindings.forEach(({ id, key }) => {
      const input = document.getElementById(id);
      if (input) input.value = state.fields[key] || "";
    });
    syncFields();
    updateProfileSelector();
  } catch (e) {
    console.error("Error loading state:", e);
  }
}

async function migrateFromLocalStorage() {
  console.log("Migrating data from localStorage to SQLite...");
  const savedGlobal = localStorage.getItem("S2_HKD_GLOBAL");
  if (!savedGlobal) return;

  try {
    const parsedGlobal = JSON.parse(savedGlobal);
    Object.assign(globalState, parsedGlobal);
    await saveGlobal();

    for (const profile of globalState.profiles) {
      const data = localStorage.getItem("S2_HKD_DATA_" + profile.id);
      if (data) {
        await fetch(`/api/profile/${profile.id}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: data
        });
      }
    }
    // Optionally clear localStorage after successful migration
    // localStorage.removeItem("S2_HKD_GLOBAL");
    console.log("Migration complete.");
  } catch (e) {
    console.error("Migration failed:", e);
  }
}


function updateProfileSelector() {
  const select = document.getElementById("profileSelect");
  if (!select) return;

  select.innerHTML = "";
  globalState.profiles.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.name;
    if (p.id === globalState.currentProfileId) opt.selected = true;
    select.appendChild(opt);
  });
}

async function switchProfile(id) {
  if (id === globalState.currentProfileId) return;

  // Save current before switching
  await saveState();

  globalState.currentProfileId = id;
  await saveGlobal();

  // Reload and refresh
  await loadState();
  renderForms();
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

const tabBar = document.getElementById("tabBar");
const formContainer = document.getElementById("formContainer");

const fieldBindings = [
  { id: "field-businessName", key: "businessName" },
  { id: "field-address", key: "address" },
  { id: "field-taxId", key: "taxId" },
  { id: "field-location", key: "location" },
  { id: "field-period", key: "period" },
  { id: "field-unit", key: "unit" },
];

fieldBindings.forEach(({ id, key }) => {
  const input = document.getElementById(id);
  input.addEventListener("input", async (event) => {
    state.fields[key] = event.target.value.trim();
    await saveState();
    syncFields();
  });
});

function syncFields() {
  Object.entries(state.fields).forEach(([key, value]) => {
    document.querySelectorAll(`[data-field="${key}"]`).forEach((el) => {
      el.textContent = value || "............................";
    });
  });
}

function createHeader(form) {
  const header = document.createElement("div");
  header.className = "sheet-header";
  header.innerHTML = `
    <div class="left">
      <div>HỘ, CÁ NHÂN KINH DOANH: <span data-field="businessName"></span></div>
      <div>Địa chỉ: <span data-field="address"></span></div>
      <div>Mã số thuế: <span data-field="taxId"></span></div>
    </div>
    <div class="right">
      <div class="form-code">Mẫu số ${form.code}</div>
      <div class="form-note">(Kèm theo Thông tư số 152/2025/TT-BTC ngày 31 tháng 12 năm 2025 của Bộ trưởng Bộ Tài chính)</div>
    </div>
  `;
  return header;
}

function createMeta() {
  const meta = document.createElement("div");
  meta.className = "sheet-meta";
  meta.innerHTML = `
    <span>Địa điểm kinh doanh: <span data-field="location"></span></span>
    <span>Kỳ kê khai: <span data-field="period"></span></span>
    <span>Đơn vị tính: <span data-field="unit"></span></span>
  `;
  return meta;
}

function createTable(form) {
  const table = document.createElement("table");
  table.className = "form-table";

  const thead = document.createElement("thead");
  form.headerRows.forEach((row) => {
    const tr = document.createElement("tr");
    row.forEach((cell) => {
      const th = document.createElement("th");
      th.textContent = cell.text;
      if (cell.colspan) th.colSpan = cell.colspan;
      if (cell.rowspan) th.rowSpan = cell.rowspan;
      tr.appendChild(th);
    });
    thead.appendChild(tr);
  });
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  tbody.id = `tbody-${form.id}`;
  table.appendChild(tbody);

  return { table, tbody };
}



function parseNumber(str) {
  if (!str) return 0;
  if (typeof str === 'number') return str;
  return parseFloat(str.replace(/\./g, "").replace(/,/g, ".")) || 0;
}

function formatNumber(num) {
  if (num === 0 || isNaN(num)) return "0";
  // Format with comma as decimal separator if preferred, strictly following VNI convention: 
  // 1.000 (thousand) but Input often uses 1000. 
  // Let's stick to standard localeString for display (1.234.567)
  return num.toLocaleString("vi-VN");
}

function calculateS2d(rows) {
  if (!rows || rows.length === 0) return;

  // Helper to extract item name from "Diễn giải"
  const extractItemName = (dienGiai) => {
    if (!dienGiai) return "Hàng hóa";
    let name = dienGiai;
    // Include "Hoàn trả" in prefixes to strip
    name = name.replace(/^(Nhập mua|Nhập|Xuất bán|Xuất|Tồn đầu kỳ|Hoàn trả):?\s*/i, "").trim();
    return name || "Hàng hóa";
  };

  // 1. Group rows by Item Name and calculate per-item Weighted Average
  const itemStats = {}; // { itemName: { openingQty, openingValue, importQty, importValue } }

  rows.forEach(row => {
    if (row.isNote) return;

    const itemName = extractItemName(row.dienGiai);

    if (!itemStats[itemName]) {
      itemStats[itemName] = { openingQty: 0, openingValue: 0, importQty: 0, importValue: 0 };
    }

    const nhapQty = parseNumber(row.nhapSoLuong);
    const nhapPrice = parseNumber(row.donGia);
    const xuatQty = parseNumber(row.xuatSoLuong);
    const tonQtyRaw = parseNumber(row.tonSoLuong);
    const tonValRaw = parseNumber(row.tonThanhTien);

    // Import row: has Import Qty or Price
    if (nhapQty > 0 || nhapPrice > 0) {
      itemStats[itemName].importQty += nhapQty;
      itemStats[itemName].importValue += (nhapQty * nhapPrice);
    }
    // Opening row: no import, no export, but has stock values
    else if (xuatQty === 0 && (tonQtyRaw > 0 || tonValRaw > 0)) {
      itemStats[itemName].openingQty += tonQtyRaw;
      itemStats[itemName].openingValue += tonValRaw;
    }
    // Export rows don't contribute to the average calculation
  });

  // 2. Calculate Weighted Average Price per Item
  const itemAvgPrice = {}; // { itemName: avgPrice }
  for (const itemName in itemStats) {
    const stats = itemStats[itemName];
    const totalQty = stats.openingQty + stats.importQty;
    const totalValue = stats.openingValue + stats.importValue;
    itemAvgPrice[itemName] = totalQty > 0 ? Math.round(totalValue / totalQty) : 0;
  }

  // 3. Re-iterate to update row values and Running Balance PER ITEM
  const itemRunningBalance = {}; // { itemName: { qty, value } }

  rows.forEach(row => {
    if (row.isNote) return;

    const itemName = extractItemName(row.dienGiai);
    const avgPrice = itemAvgPrice[itemName] || 0;

    if (!itemRunningBalance[itemName]) {
      itemRunningBalance[itemName] = { qty: 0, value: 0 };
    }

    let nhapQty = parseNumber(row.nhapSoLuong);
    let nhapPrice = parseNumber(row.donGia);
    let xuatQty = parseNumber(row.xuatSoLuong);

    const isImport = nhapQty > 0 || nhapPrice > 0;
    const isExport = xuatQty > 0;
    const isOpening = !isImport && !isExport && (parseNumber(row.tonSoLuong) > 0 || parseNumber(row.tonThanhTien) > 0);

    // UPDATE: Import
    if (isImport) {
      const nhapVal = nhapQty * nhapPrice;
      row.nhapThanhTien = formatNumber(nhapVal);
      row.nhapSoLuong = formatNumber(nhapQty);

      itemRunningBalance[itemName].qty += nhapQty;
      itemRunningBalance[itemName].value += nhapVal;
    }

    // UPDATE: Export
    if (isExport) {
      const xuatVal = xuatQty * avgPrice;

      row.donGia = formatNumber(avgPrice);
      row.xuatThanhTien = formatNumber(xuatVal);
      row.xuatSoLuong = formatNumber(xuatQty);

      itemRunningBalance[itemName].qty -= xuatQty;
      itemRunningBalance[itemName].value -= xuatVal;
    }

    // UPDATE: Opening
    if (isOpening) {
      itemRunningBalance[itemName].qty += parseNumber(row.tonSoLuong);
      itemRunningBalance[itemName].value += parseNumber(row.tonThanhTien);
    }

    // Update "Tồn" (Stock) for THIS row with THIS ITEM's running balance
    row.tonSoLuong = formatNumber(itemRunningBalance[itemName].qty);
    row.tonThanhTien = formatNumber(itemRunningBalance[itemName].value);
  });
}



function createRowControls(form, tbody) {
  const controls = document.createElement("div");
  controls.className = "sheet-controls no-print";

  const title = document.createElement("h3");
  title.textContent = "Thêm dòng dữ liệu";
  controls.appendChild(title);

  const rowGrid = document.createElement("div");
  rowGrid.className = "row-grid";

  const inputs = {};
  form.columns.forEach((col) => {
    // Skip calculated fields for input in S2d (automatic calculation)
    if (form.id === "s2d" && ["nhapThanhTien", "xuatThanhTien", "tonSoLuong", "tonThanhTien"].includes(col.key)) {
      return;
    }

    const label = document.createElement("label");
    label.textContent = col.label;

    const input = document.createElement("input");
    if (col.key === "ngayThang") {
      input.type = "date";
      // Default to Today in YYYY-MM-DD format
      input.value = new Date().toISOString().split('T')[0];
    } else {
      input.type = "text";
    }

    input.placeholder = col.label;
    label.appendChild(input);
    rowGrid.appendChild(label);
    inputs[col.key] = input;
  });

  controls.appendChild(rowGrid);

  // --- LINKED ACTIONS & STOCK SELECTION ---
  const linkOptions = document.createElement("div");
  linkOptions.className = "link-options";
  linkOptions.style.marginTop = "12px";
  linkOptions.style.fontSize = "13px";
  linkOptions.style.display = "flex";
  linkOptions.style.gap = "16px";
  linkOptions.style.alignItems = "center";

  // Checkbox: Create Cash Entry (Thu/Chi)
  const linkCashLabel = document.createElement("label");
  linkCashLabel.style.display = "flex";
  linkCashLabel.style.alignItems = "center";
  linkCashLabel.style.gap = "6px";
  linkCashLabel.style.cursor = "pointer";

  const linkCashCheck = document.createElement("input");
  linkCashCheck.type = "checkbox";

  let linkCashText = "";
  if (form.id === "s2d") {
    linkCashText = "Tạo phiếu chi (S2e)";
  } else if (["s1a", "s2a", "s2b"].includes(form.id)) {
    linkCashText = "Thu tiền ngay (S2e)";
  }

  if (linkCashText) {
    linkCashLabel.appendChild(linkCashCheck);
    linkCashLabel.appendChild(document.createTextNode(linkCashText));
    linkOptions.appendChild(linkCashLabel);
  }

  // Checkbox: Bank Payment (For Revenue Forms)
  let linkBankCheck = null;
  if (["s1a", "s2a", "s2b"].includes(form.id)) {
    const linkBankLabel = document.createElement("label");
    linkBankLabel.style.display = "flex";
    linkBankLabel.style.alignItems = "center";
    linkBankLabel.style.gap = "6px";
    linkBankLabel.style.cursor = "pointer";

    linkBankCheck = document.createElement("input");
    linkBankCheck.type = "checkbox";

    linkBankLabel.appendChild(linkBankCheck);
    linkBankLabel.appendChild(document.createTextNode("Thanh toán qua Ngân hàng"));
    linkOptions.appendChild(linkBankLabel);
  }

  // Checkbox: Debt Recording (Ghi nợ) - For Revenue Forms
  let linkDebtCheck = null;
  if (["s1a", "s2a", "s2b"].includes(form.id)) {
    const linkDebtLabel = document.createElement("label");
    linkDebtLabel.style.display = "flex";
    linkDebtLabel.style.alignItems = "center";
    linkDebtLabel.style.gap = "6px";
    linkDebtLabel.style.cursor = "pointer";

    linkDebtCheck = document.createElement("input");
    linkDebtCheck.type = "checkbox";

    linkDebtLabel.appendChild(linkDebtCheck);
    linkDebtLabel.appendChild(document.createTextNode("Ghi nợ (Công nợ)"));
    linkOptions.appendChild(linkDebtLabel);
  }

  // Checkbox: Debt Payment (Trả nợ) - For S2e (Cash Ledger)
  let linkPaymentCheck = null;
  if (form.id === "s2e") {
    const linkPaymentLabel = document.createElement("label");
    linkPaymentLabel.style.display = "flex";
    linkPaymentLabel.style.alignItems = "center";
    linkPaymentLabel.style.gap = "6px";
    linkPaymentLabel.style.cursor = "pointer";

    linkPaymentCheck = document.createElement("input");
    linkPaymentCheck.type = "checkbox";

    linkPaymentLabel.appendChild(linkPaymentCheck);
    linkPaymentLabel.appendChild(document.createTextNode("Ghi giảm nợ (Công nợ)"));
    linkOptions.appendChild(linkPaymentLabel);
  }

  // Notes input for S2d linking (For Revenue Forms)
  let s2dNotesInput = null;
  if (["s1a", "s2a", "s2b"].includes(form.id)) {
    const notesLabel = document.createElement("div");
    notesLabel.style.marginTop = "8px";
    notesLabel.style.display = "flex";
    notesLabel.style.gap = "8px";
    notesLabel.style.alignItems = "center";
    notesLabel.innerHTML = `<strong>Ghi chú (S2d):</strong>`;

    s2dNotesInput = document.createElement("input");
    s2dNotesInput.type = "text";
    s2dNotesInput.placeholder = "Ghi chú sẽ lưu vào sổ kho...";
    s2dNotesInput.style.flex = "1";
    s2dNotesInput.style.padding = "6px 10px";
    s2dNotesInput.style.border = "1px solid #ccc";
    s2dNotesInput.style.borderRadius = "8px";

    notesLabel.appendChild(s2dNotesInput);
    linkOptions.appendChild(notesLabel);
  }

  // Button: Select From Stock (For Revenue Forms)
  let pickStockBtn = null;
  if (["s1a", "s2a", "s2b"].includes(form.id)) {
    pickStockBtn = document.createElement("button");
    pickStockBtn.type = "button";
    pickStockBtn.textContent = "📦 Chọn từ kho (S2d)";
    pickStockBtn.className = "btn-small";
    pickStockBtn.style.marginLeft = "auto";
    pickStockBtn.onclick = () => showStockSelector((selectedItems) => {
      // Callback when items picked
      const itemNames = selectedItems.map(i => i.name).join(", ");

      if (inputs["dienGiai"]) inputs["dienGiai"].value = `Bán ${itemNames}`;

      // Auto-Fill Voucher No (So Hieu)
      let autoCode = "";
      if (inputs["soHieu"]) {
        // Gen: PX + Random
        const now = new Date();
        autoCode = `PX${now.getDate()}${now.getMinutes()}${now.getSeconds()}`;
        inputs["soHieu"].value = autoCode;
      }

      // Get notes from input
      const ghiChu = s2dNotesInput ? s2dNotesInput.value.trim() : "";

      // Trigger Auto-Export in S2d (pass soHieu and ghiChu)
      selectedItems.forEach(item => {
        addLinkedStockExport(item, autoCode, ghiChu);
      });

      // Select "Thu tien ngay" automatically if they picked stock
      linkCashCheck.checked = true;

      alert(`Đã tạo phiếu xuất kho cho: ${itemNames}`);
    });
    linkOptions.appendChild(pickStockBtn);
  }

  controls.appendChild(linkOptions);
  // ----------------------------------------

  const noteTitle = document.createElement("h3");
  noteTitle.textContent = "Thêm dòng ghi chú";
  noteTitle.style.marginTop = "16px";
  controls.appendChild(noteTitle);

  const noteInput = document.createElement("input");
  noteInput.type = "text";
  noteInput.placeholder = "Ví dụ: 1. Ngành nghề ...";
  noteInput.style.width = "100%";
  noteInput.style.padding = "10px 12px";
  noteInput.style.border = "1px solid var(--frame)";
  noteInput.style.borderRadius = "10px";
  noteInput.style.background = "#fffaf2";
  controls.appendChild(noteInput);

  const actions = document.createElement("div");
  actions.className = "row-actions";

  const addRowBtn = document.createElement("button");
  addRowBtn.type = "button";
  addRowBtn.textContent = "Thêm dòng";

  const addNoteBtn = document.createElement("button");
  addNoteBtn.type = "button";
  addNoteBtn.textContent = "Thêm ghi chú";

  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.textContent = "Xóa tất cả";

  actions.appendChild(addRowBtn);
  actions.appendChild(addNoteBtn);
  actions.appendChild(clearBtn);
  controls.appendChild(actions);

  addRowBtn.addEventListener("click", async () => {
    const rowData = {};
    let hasValue = false;
    form.columns.forEach((col) => {
      if (!inputs[col.key]) {
        rowData[col.key] = "";
        return;
      }

      let val = inputs[col.key].value.trim();

      // Convert Date YYYY-MM-DD to DD/MM/YYYY for display/storage
      if (col.key === "ngayThang" && val.includes("-")) {
        const [y, m, d] = val.split("-");
        val = `${d}/${m}/${y}`;
      }

      rowData[col.key] = val;
      if (rowData[col.key]) hasValue = true;
    });

    if (!hasValue) return;

    if (!state.rows[form.id]) state.rows[form.id] = [];
    state.rows[form.id].push(rowData);
    await saveState();
    renderRows(form.id);

    // Clear inputs
    form.columns.forEach((col) => {
      if (inputs[col.key]) inputs[col.key].value = "";
    });

    // Handle Linked Actions
    if (linkCashCheck && linkCashCheck.checked) {
      await handleLinkedEntry(form.id, rowData);
      linkCashCheck.checked = false; // Reset
    }

    // Handle Debt Recording
    if (linkDebtCheck && linkDebtCheck.checked) {
      await handleDebtEntry(form.id, rowData);
      linkDebtCheck.checked = false; // Reset
    }

    // Handle Debt Payment
    if (linkPaymentCheck && linkPaymentCheck.checked) {
      await handleDebtPaymentEntry(form.id, rowData);
      linkPaymentCheck.checked = false; // Reset
    }
  });

  addNoteBtn.addEventListener("click", async () => {
    const value = noteInput.value.trim();
    if (!value) return;

    if (!state.rows[form.id]) state.rows[form.id] = [];
    state.rows[form.id].push({ isNote: true, value });
    await saveState();
    renderRows(form.id);
    noteInput.value = "";
  });

  clearBtn.addEventListener("click", async () => {
    if (confirm("Bạn có chắc chắn muốn xóa tất cả dữ liệu trong sổ này?")) {
      state.rows[form.id] = [];
      await saveState();
      renderRows(form.id);
    }
  });

  return controls;
}

function createSignature() {
  const sig = document.createElement("div");
  sig.className = "signature";
  sig.innerHTML = `
    <div class="sig-box">
      Ngày ... tháng ... năm ...<br />
      NGƯỜI ĐẠI DIỆN HỘ KINH DOANH/ CÁ NHÂN KINH DOANH<br />
      (Ký, ghi rõ họ tên và đóng dấu (nếu có))
    </div>
  `;
  return sig;
}

function renderForms() {
  formContainer.innerHTML = "";
  tabBar.innerHTML = "";

  forms.forEach((form, index) => {
    const tab = document.createElement("button");
    tab.textContent = form.code;
    tab.dataset.form = form.id;
    tab.addEventListener("click", () => setActiveForm(form.id));
    tabBar.appendChild(tab);

    const section = document.createElement("section");
    section.className = "sheet";
    section.dataset.form = form.id;

    section.appendChild(createHeader(form));

    const titleDiv = document.createElement("div");
    titleDiv.className = "sheet-title";
    titleDiv.innerHTML = `<h1>${form.title}</h1>`;
    section.appendChild(titleDiv);

    section.appendChild(createMeta());

    const { table, tbody } = createTable(form);
    const controls = createRowControls(form, tbody);
    section.appendChild(controls);
    section.appendChild(table);
    section.appendChild(createSignature());

    formContainer.appendChild(section);

    if (index === 0) {
      setActiveForm(form.id);
    }

    renderRows(form.id);
  });

  syncFields();
}

function setActiveForm(formId) {
  document.querySelectorAll(".sheet").forEach((sheet) => {
    sheet.classList.toggle("active", sheet.dataset.form === formId);
  });
  document.querySelectorAll(".tab-bar button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.form === formId);
  });
}

// Filter logic
const filterSearch = document.getElementById("filter-search");
const filterDateFrom = document.getElementById("filter-dateFrom");
const filterDateTo = document.getElementById("filter-dateTo");

[filterSearch, filterDateFrom, filterDateTo].forEach(el => {
  el.addEventListener("input", async () => {
    state.filters.search = filterSearch.value.trim().toLowerCase();
    state.filters.dateFrom = filterDateFrom.value;
    state.filters.dateTo = filterDateTo.value;
    await saveState();
    forms.forEach(f => renderRows(f.id));
  });
});

function renderRows(formId) {
  const form = forms.find((f) => f.id === formId);
  const tbody = document.getElementById(`tbody-${formId}`);
  if (!tbody) return;

  // CRITICAL: Calculate balance logic before rendering
  if (formId === "s2d") {
    calculateS2d(state.rows["s2d"] || []);
  } else if (formId === "congNo") {
    calculateDebtBalance();
  }

  tbody.innerHTML = "";
  let rows = state.rows[formId] || [];

  // Apply filters
  const { search, dateFrom, dateTo } = state.filters;
  if (search || dateFrom || dateTo) {
    rows = rows.filter(r => {
      if (r.isNote) return true; // Keep notes for now

      const matchesSearch = !search || Object.values(r).some(val => String(val).toLowerCase().includes(search));

      let matchesDate = true;
      if (r.ngayThang) {
        // Try to parse Vietnamese date dd/mm/yyyy or ISO
        const parts = r.ngayThang.split("/");
        let rowDate = null;
        if (parts.length === 3) {
          rowDate = new Date(parts[2], parts[1] - 1, parts[0]);
        } else {
          rowDate = new Date(r.ngayThang);
        }

        if (!isNaN(rowDate.getTime())) {
          if (dateFrom && rowDate < new Date(dateFrom)) matchesDate = false;
          if (dateTo && rowDate > new Date(dateTo)) matchesDate = false;
        }
      }

      return matchesSearch && matchesDate;
    });
  }

  rows.forEach((rowData, index) => {
    const tr = document.createElement("tr");
    // ... rest of renderRows is same, but we need to use the original index for deletion if we filtered
    // To fix deletion on filtered rows, we should use a unique ID instead of index
    const originalIndex = (state.rows[formId] || []).indexOf(rowData);

    if (rowData.isNote) {
      tr.className = "note-row";
      const td = document.createElement("td");
      td.textContent = rowData.value;
      td.colSpan = form.columns.length + 1;
      tr.appendChild(td);
    } else {
      form.columns.forEach((col) => {
        const td = document.createElement("td");
        td.textContent = rowData[col.key] || "";
        tr.appendChild(td);
      });
    }

    const actionTd = document.createElement("td");
    actionTd.className = "no-print action-cell";
    actionTd.style.display = "flex";
    actionTd.style.gap = "4px";

    // Payment Button (Only for Debt Ledger)
    if (formId === "congNo" && !rowData.isNote) {
      const payBtn = document.createElement("button");
      payBtn.innerHTML = "💰";
      payBtn.className = "btn-icon-pay";
      payBtn.title = "Thanh toán cho dòng này";
      payBtn.style.padding = "4px 8px";
      payBtn.style.fontSize = "16px";
      payBtn.style.cursor = "pointer";
      payBtn.style.border = "1px solid #ccc";
      payBtn.style.borderRadius = "4px";
      payBtn.style.background = "#fff";
      payBtn.onclick = () => showDirectPaymentModal(rowData);
      actionTd.appendChild(payBtn);
    }

    // Edit Button
    if (!rowData.isNote) {
      const editBtn = document.createElement("button");
      editBtn.innerHTML = "✏️";
      editBtn.className = "btn-icon-edit";
      editBtn.title = "Sửa dòng này";
      editBtn.onclick = async () => {
        // Simple prompt-based edit for each field
        const updatedRow = { ...rowData };
        let changed = false;
        form.columns.forEach(col => {
          const newVal = prompt(`Sửa "${col.label}":`, rowData[col.key] || "");
          if (newVal !== null && newVal !== rowData[col.key]) {
            updatedRow[col.key] = newVal;
            changed = true;
          }
        });
        if (changed) {
          state.rows[formId][originalIndex] = updatedRow;
          // Recalculate if S2d
          if (formId === "s2d") {
            calculateS2d(state.rows["s2d"]);
          }
          await saveState();
          renderRows(formId);
        }
      };
      actionTd.appendChild(editBtn);
    }

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑️";
    deleteBtn.className = "btn-icon-delete";
    deleteBtn.title = "Xóa dòng này";
    deleteBtn.onclick = async () => {
      // Prompt for delete reason
      const deleteReason = prompt("Nhập lý do xóa (hoặc bỏ trống):", "");
      if (deleteReason === null) return; // Cancelled

      // Check if this is a revenue row with linked S2d export
      const isRevenueForm = ["s1a", "s2a", "s2b"].includes(formId);
      const dienGiai = rowData.dienGiai || "";
      const isLinkedSale = dienGiai.startsWith("Bán ");

      if (isRevenueForm && isLinkedSale) {
        // Extract item name from "Bán [ItemName]"
        const itemName = dienGiai.replace(/^Bán\s*/, "").trim();
        // Find and reverse the export in S2d by creating an import (return)
        if (confirm(`Dòng này được liên kết với xuất kho "${itemName}". Bạn có muốn tự động tạo phiếu nhập kho (hoàn trả) trong S2d?`)) {
          // Find the export row in S2d to get quantity
          const s2dRows = state.rows["s2d"] || [];
          const exportRow = s2dRows.find(r => r.dienGiai && r.dienGiai.includes(itemName) && r.dienGiai.startsWith("Xuất"));
          if (exportRow) {
            const qty = parseNumber(exportRow.xuatSoLuong);
            const avgPrice = parseNumber(exportRow.donGia);
            // Create Return/Import entry
            const now = new Date();
            const d = String(now.getDate()).padStart(2, '0');
            const m = String(now.getMonth() + 1).padStart(2, '0');
            const y = now.getFullYear();
            const dateStr = `${d}/${m}/${y}`;

            const returnRow = {
              soHieu: rowData.soHieu ? `HT-${rowData.soHieu}` : "",
              ngayThang: dateStr,
              dienGiai: `Hoàn trả: ${itemName}`,
              donVi: exportRow.donVi || "",
              donGia: formatNumber(avgPrice),
              nhapSoLuong: formatNumber(qty),
              nhapThanhTien: "",
              xuatSoLuong: "",
              xuatThanhTien: "",
              tonSoLuong: "",
              tonThanhTien: "",
              ghiChu: deleteReason || ""  // Save delete reason
            };
            state.rows["s2d"].push(returnRow);
            calculateS2d(state.rows["s2d"]);
            alert(`Đã tạo phiếu nhập kho (hoàn trả) cho "${itemName}" trong S2d.`);
          }
        }
      }

      state.rows[formId].splice(originalIndex, 1);
      await saveState();
      renderRows(formId);
    };
    actionTd.appendChild(deleteBtn);
    tr.appendChild(actionTd);
    tbody.appendChild(tr);
  });

  updateTotals(formId);
}

function updateTotals(formId) {
  // Simple footer total logic
  const form = forms.find(f => f.id === formId);
  const tbody = document.getElementById(`tbody-${formId}`);
  if (!tbody || !form) return;

  // Remove existing footer
  const existingFooters = tbody.querySelectorAll(".footer-total");
  existingFooters.forEach(f => f.remove());

  // Check if there are numeric columns to sum
  const numericCols = ["soTien", "nhapThanhTien", "xuatThanhTien", "tonThanhTien", "thu", "chi"];
  const totals = {};
  let hasTotals = false;

  const visibleRows = Array.from(tbody.querySelectorAll("tr:not(.note-row)"));
  if (visibleRows.length === 0) return;

  form.columns.forEach(col => {
    if (numericCols.includes(col.key)) {
      totals[col.key] = visibleRows.reduce((sum, tr) => {
        const cellIndex = form.columns.findIndex(c => c.key === col.key);
        const val = parseNumber(tr.cells[cellIndex].textContent);
        return sum + val;
      }, 0);
      hasTotals = true;
    }
  });

  if (hasTotals) {
    const tr = document.createElement("tr");
    tr.className = "footer-total";
    tr.style.fontWeight = "bold";
    tr.style.background = "#eee";

    form.columns.forEach(col => {
      const td = document.createElement("td");
      if (totals[col.key] !== undefined) {
        td.textContent = totals[col.key].toLocaleString("vi-VN");
        td.style.textAlign = "right";
      } else if (col.key === "dienGiai" || col.key === "soHieu") {
        td.textContent = col.key === "dienGiai" ? "TỔNG CỘNG" : "";
      }
      tr.appendChild(td);
    });

    // Empty action cell
    const actionTd = document.createElement("td");
    actionTd.className = "no-print";
    tr.appendChild(actionTd);

    tbody.appendChild(tr);
  }
}


// --- LINKING HELPERS ---

// --- LINKING HELPERS ---

function getAvailableStock(itemName) {
  const rows = state.rows["s2d"] || [];
  let qty = 0;

  // Aggregation logic similar to showStockSelector but for quantity
  rows.forEach(r => {
    if (r.isNote) return;

    let name = r.dienGiai || "";
    // Normalize name check
    if (name.toLowerCase().includes(itemName.toLowerCase())) {
      const nhap = parseNumber(r.nhapSoLuong);
      const xuat = parseNumber(r.xuatSoLuong);
      const ton = parseNumber(r.tonSoLuong);

      // If it's an Opening row (no import/export), it adds to stock
      // If it's Import, add. If Export, subtract.
      // However, calculateS2d updates 'tonSoLuong' as a running balance on every row.
      // So we cannot just sum 'tonSoLuong'.
      // We should sum Imports and Openings, subtract Exports.

      // Better strategy: Filter for this item specifically? 
      // Since S2d is currently calculated globally, this is tricky.
      // BUT, let's assume valid data entry:

      if (r.dienGiai.startsWith("Tồn đầu kỳ") || r.dienGiai.startsWith("Nhập")) {
        if (r.dienGiai.toLowerCase().includes(itemName.toLowerCase())) {
          // It's an internal match
        }
      }
    }
  });

  // SIMPLIFIED APPROACH: Filter rows by Name pattern, then sum (Import + Opening - Export)
  let totalIn = 0;
  let totalOut = 0;

  rows.forEach(r => {
    if (r.isNote) return;
    const name = r.dienGiai || "";
    if (name.toLowerCase().includes(itemName.toLowerCase())) {
      const nhap = parseNumber(r.nhapSoLuong);
      const xuat = parseNumber(r.xuatSoLuong);
      // Opening stock often sits in 'tonSoLuong' on the first row or specific row where 'xuat' and 'nhap' are 0
      const isOpening = (nhap === 0 && xuat === 0 && parseNumber(r.tonSoLuong) > 0);

      if (isOpening) totalIn += parseNumber(r.tonSoLuong);
      else totalIn += nhap;

      totalOut += xuat;
    }
  });

  return totalIn - totalOut;
}

async function handleLinkedEntry(sourceId, data) {
  // Logic: Source -> S2e (Cash)
  // 1. S2d Import -> Chi
  if (sourceId === "s2d") {
    const nhapVal = parseNumber(data.nhapThanhTien);
    if (nhapVal > 0) {
      const row = {
        soHieu: data.soHieu,
        ngayThang: data.ngayThang,
        dienGiai: `Chi tiền nhập kho: ${data.dienGiai || '...'}`,
        chi: formatNumber(nhapVal)
      };
      await addAutoRow("s2e", row);
      renderRows("s2e"); // Auto-refresh S2e
      alert("Đã tự động tạo phiếu CHI trong S2e");
    }
  }
  // 2. Revenue (S1a/S2a...) -> Thu
  else if (["s1a", "s2a", "s2b"].includes(sourceId)) {
    const amount = parseNumber(data.soTien);
    if (amount > 0) {
      const row = {
        soHieu: data.soHieu || "",
        ngayThang: data.ngayThang,
        dienGiai: `Thu tiền bán hàng: ${data.dienGiai || '...'}`,
        thu: formatNumber(amount)
      };
      await addAutoRow("s2e", row);
      renderRows("s2e"); // Auto-refresh S2e
      alert("Đã tự động tạo phiếu THU trong S2e");
    }
  }
}


// Handle Debt Entry (Ghi nợ)
async function handleDebtEntry(sourceId, data) {
  // Revenue -> Công nợ (Increase Debt = Customer owes)
  if (["s1a", "s2a", "s2b"].includes(sourceId)) {
    const amount = parseNumber(data.soTien);
    if (amount > 0) {
      const row = {
        ngayThang: data.ngayThang,
        soHieu: data.soHieu || "",
        doiTuong: "Khách hàng",  // Default, could be input
        dienGiai: `Ghi nợ: ${data.dienGiai || '...'}`,
        psTang: formatNumber(amount),
        psGiam: "",
        soDu: ""
      };
      await addAutoRow("congNo", row);
      await calculateDebtBalance(); // Calculate running balance
      renderRows("congNo"); // Auto-refresh Công nợ
      alert("Đã ghi nhận công nợ trong Sổ Công Nợ");
    }
  }
}

// Handle Debt Payment Entry (Ghi trả nợ)
async function handleDebtPaymentEntry(sourceId, data) {
  // S2e (Cash) -> Công nợ (Decrease Debt = Customer pays)
  if (sourceId === "s2e") {
    const amount = parseNumber(data.thu); // Use 'thu' as payment
    if (amount > 0) {
      const row = {
        ngayThang: data.ngayThang,
        soHieu: data.soHieu || "",
        doiTuong: "Khách hàng",  // Default
        dienGiai: `Trả nợ: ${data.dienGiai || '...'}`,
        psTang: "",
        psGiam: formatNumber(amount),
        soDu: ""
      };
      await addAutoRow("congNo", row);
      await calculateDebtBalance(); // Calculate running balance
      renderRows("congNo"); // Auto-refresh Công nợ
      alert("Đã ghi nhận khoản TRẢ NỢ trong Sổ Công Nợ");
    }
  }
}

// Calculate running balance for Debt Ledger
async function calculateDebtBalance() {
  const rows = state.rows["congNo"] || [];
  let balance = 0;

  rows.forEach(row => {
    if (row.isNote) return;
    const tang = parseNumber(row.psTang);
    const giam = parseNumber(row.psGiam);
    balance += tang - giam;
    row.soDu = formatNumber(balance);
  });

  await saveState();
}


async function addLinkedStockExport(item, soHieu, ghiChu) {
  // item = { name, quantity }, soHieu = voucher number, ghiChu = notes from revenue form
  // 1. Strict Date Format (dd/mm/yyyy)
  const now = new Date();
  const d = String(now.getDate()).padStart(2, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const y = now.getFullYear();
  const dateStr = `${d}/${m}/${y}`;

  const row = {
    soHieu: soHieu || "",  // Pass voucher number from revenue form
    ngayThang: dateStr,
    dienGiai: `Xuất bán: ${item.name}`,
    xuatSoLuong: formatNumber(item.quantity),
    // unit price and amounts auto-calculated by S2d logic
    tonSoLuong: "",
    tonThanhTien: "",
    ghiChu: ghiChu || ""  // Pass notes from revenue form
  };

  // 2. Add to S2d
  if (!state.rows["s2d"]) state.rows["s2d"] = [];
  state.rows["s2d"].push(row);

  // 3. Recalculate & Save
  calculateS2d(state.rows["s2d"]);
  await saveState();
  renderRows("s2d"); // Auto-refresh S2d

  console.log("Added Export Row:", row);
}

async function addAutoRow(targetId, rowData) {
  if (!state.rows[targetId]) state.rows[targetId] = [];
  state.rows[targetId].push(rowData);
  await saveState();
}


function showStockSelector(callback) {
  // 1. Aggregate Stock from S2d
  const stockMap = {};
  const rows = state.rows["s2d"] || [];

  rows.forEach(r => {
    if (r.isNote) return;
    let name = r.dienGiai || "Hàng hóa";
    name = name.replace(/^(Nhập|Xuất)( bán| mua)?:?\s*/i, "").trim();
    name = name.replace(/^Tồn đầu kỳ:?\s*/i, "").trim(); // Remove opening prefix

    if (name && !stockMap[name]) stockMap[name] = 0;
  });

  // Get unique names
  const names = Object.keys(stockMap).filter(n => n.length > 0);
  if (names.length === 0) {
    alert("Chưa có dữ liệu hàng hóa trong S2d (Sổ Kho)!");
    return;
  }

  // 2. Build Modal UI
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";

  const modal = document.createElement("div");
  modal.className = "modal-content";

  modal.innerHTML = `
      <div class="modal-header">
        <h3>Chọn hàng từ kho</h3>
      </div>
      <div class="modal-body">
        <label>
           <strong>Tên hàng hóa:</strong>
           <select id="stock-select" style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid #ccc; margin-top: 4px;">
              ${names.map(n => `<option value="${n}">${n}</option>`).join("")}
           </select>
        </label>
        <div id="stock-info" style="font-size: 11px; color: #666; margin-top: -10px; margin-bottom: 10px;">
           <!-- Stock info will appear here -->
        </div>
        <label>
           <strong>Số lượng xuất:</strong>
           <input type="number" id="stock-qty" value="1" min="0.01" step="0.01" style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid #ccc; margin-top: 4px;" />
        </label>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn modal-close-btn" id="modal-cancel">Hủy bỏ</button>
        <button type="button" class="btn" id="modal-confirm">Xác nhận</button>
      </div>
    `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  const select = document.getElementById("stock-select");
  const info = document.getElementById("stock-info");

  // Update info on change
  const updateInfo = () => {
    const name = select.value;
    const available = getAvailableStock(name);
    info.textContent = `Tồn kho khả dụng: ${available.toLocaleString("vi-VN")}`;
    info.style.color = available > 0 ? "green" : "red";
  };

  select.onchange = updateInfo;
  updateInfo(); // init

  // Focus input
  setTimeout(() => {
    document.getElementById("stock-qty").focus();
    document.getElementById("stock-qty").select();
  }, 100);

  // Handlers
  const close = () => document.body.removeChild(overlay);

  document.getElementById("modal-cancel").onclick = close;

  document.getElementById("modal-confirm").onclick = async () => {
    const qtyInput = document.getElementById("stock-qty");

    const itemName = select.value;
    const qty = parseFloat(qtyInput.value);
    const available = getAvailableStock(itemName);

    if (itemName && qty > 0) {
      if (qty > available) {
        if (!confirm(`Cảnh báo: Số lượng xuất (${qty}) lớn hơn tồn kho (${available}). Bạn có chắc chắn muốn xuất âm kho?`)) {
          return;
        }
      }
      await callback([{ name: itemName, quantity: qty }]);
      close();
    } else {
      alert("Vui lòng kiểm tra lại số lượng!");
    }
  };


  // Close on click outside
  overlay.onclick = (e) => {
    if (e.target === overlay) close();
  };
}

function showDirectPaymentModal(rowData) {
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";

  const modal = document.createElement("div");
  modal.className = "modal-content";

  const currentBalance = parseNumber(rowData.soDu);
  const doiTuong = rowData.doiTuong || "Khách hàng";

  modal.innerHTML = `
      <div class="modal-header">
        <h3>Thanh toán Công nợ</h3>
      </div>
      <div class="modal-body">
        <div style="margin-bottom: 15px; background: #f0f7ff; padding: 10px; border-radius: 8px; border: 1px dashed #007bff;">
          <div style="font-weight: bold;">Đối tượng: ${doiTuong}</div>
          <div>Dư nợ hiện tại: <span style="color: red; font-weight: bold;">${formatNumber(currentBalance)}</span></div>
        </div>
        
        <label>
           <strong>Hình thức:</strong>
           <select id="pay-type" style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid #ccc; margin-top: 4px; margin-bottom: 15px;">
              <option value="thu">Khách trả tiền cho mình (Phiếu Thu)</option>
              <option value="chi">Mình trả tiền cho đối tác (Phiếu Chi)</option>
           </select>
        </label>
        
        <label>
           <strong>Số tiền thanh toán:</strong>
           <input type="text" id="pay-amount" value="${formatNumber(currentBalance)}" style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid #ccc; margin-top: 4px;" />
        </label>
        <div style="font-size: 11px; color: #666; margin-top: 4px;">Ví dụ: 5.000.000</div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn modal-close-btn" id="pay-cancel">Hủy bỏ</button>
        <button type="button" class="btn" id="pay-confirm" style="background: #28a745;">Xác nhận</button>
      </div>
    `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  const amountInput = document.getElementById("pay-amount");
  const typeSelect = document.getElementById("pay-type");

  // Focus and select
  setTimeout(() => {
    amountInput.focus();
    amountInput.select();
  }, 100);

  // Close handler
  const close = () => document.body.removeChild(overlay);

  document.getElementById("pay-cancel").onclick = close;

  document.getElementById("pay-confirm").onclick = async () => {
    const amount = parseNumber(amountInput.value);
    const type = typeSelect.value;

    if (amount <= 0) {
      alert("Số tiền không hợp lệ!");
      return;
    }

    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;

    // 1. Add to Debt Ledger
    const debtRow = {
      ngayThang: dateStr,
      soHieu: `TT-${Date.now().toString().slice(-4)}`,
      doiTuong: doiTuong,
      dienGiai: `Thanh toán nợ: ${rowData.dienGiai || '...'}`,
      psTang: "",
      psGiam: formatNumber(amount),
      soDu: ""
    };
    await addAutoRow("congNo", debtRow);
    await calculateDebtBalance();

    // 2. Add to Cash Ledger (S2e)
    const cashRow = {
      soHieu: debtRow.soHieu,
      ngayThang: dateStr,
      dienGiai: `${type === 'thu' ? 'Thu tiền nợ' : 'Chi trả nợ'}: ${doiTuong}`,
      thu: type === 'thu' ? formatNumber(amount) : "",
      chi: type === 'chi' ? formatNumber(amount) : ""
    };
    await addAutoRow("s2e", cashRow);

    await saveState();
    renderRows("congNo");
    renderRows("s2e");

    alert(`Đã hoàn tất thanh toán ${formatNumber(amount)}.\nDòng mới đã được thêm vào Sổ Công nợ và Sổ Chi tiết tiền!`);
    close();
  };


  overlay.onclick = (e) => {
    if (e.target === overlay) close();
  };
}

// --- MULTI-PROFILE UI LOGIC ---

const profileSelect = document.getElementById("profileSelect");
if (profileSelect) {
  profileSelect.addEventListener("change", (e) => {
    switchProfile(e.target.value);
  });
}

const manageProfilesBtn = document.getElementById("manageProfilesBtn");
if (manageProfilesBtn) {
  manageProfilesBtn.addEventListener("click", () => {
    showManageProfilesModal();
  });
}

function showManageProfilesModal() {
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";

  const modal = document.createElement("div");
  modal.className = "modal-content";
  modal.style.width = "500px";

  const renderProfileList = (container) => {
    container.innerHTML = "";
    globalState.profiles.forEach(p => {
      const item = document.createElement("div");
      item.className = "profile-item";

      const nameSpan = document.createElement("span");
      nameSpan.className = "profile-item-name";
      nameSpan.textContent = p.name + (p.id === globalState.currentProfileId ? " (Đang chọn)" : "");

      const actions = document.createElement("div");
      actions.className = "profile-actions";

      const editBtn = document.createElement("button");
      editBtn.innerHTML = "✏️";
      editBtn.className = "btn-icon-edit";
      editBtn.title = "Đổi tên";
      editBtn.onclick = async () => {
        const newName = prompt("Nhập tên mới cho hồ sơ:", p.name);
        if (newName && newName.trim()) {
          p.name = newName.trim();
          await saveGlobal();
          updateProfileSelector();
          renderProfileList(container);
        }
      };

      const delBtn = document.createElement("button");
      delBtn.innerHTML = "🗑️";
      delBtn.className = "btn-icon-delete";
      delBtn.title = "Xóa hồ sơ";
      delBtn.onclick = async () => {
        if (globalState.profiles.length <= 1) {
          alert("Không thể xóa hồ sơ cuối cùng!");
          return;
        }
        if (confirm(`Bạn có chắc muốn xóa hồ sơ "${p.name}"? Toàn bộ dữ liệu của hộ này sẽ bị mất.`)) {
          // Remove from API
          await fetch(`/api/profile/${p.id}`, { method: 'DELETE' });

          // Remove from list
          globalState.profiles = globalState.profiles.filter(x => x.id !== p.id);

          // If deleted current, switch to first available
          if (p.id === globalState.currentProfileId) {
            globalState.currentProfileId = globalState.profiles[0].id;
            await saveGlobal();
            await loadState();
            renderForms();
          } else {
            await saveGlobal();
            updateProfileSelector();
          }
          renderProfileList(container);
        }
      };

      actions.appendChild(editBtn);
      actions.appendChild(delBtn);
      item.appendChild(nameSpan);
      item.appendChild(actions);
      container.appendChild(item);
    });
  };

  modal.innerHTML = `
    <div class="modal-header">
      <h3>Quản lý Hồ sơ Hộ kinh doanh</h3>
    </div>
    <div class="modal-body">
      <div id="profile-list-container"></div>
      <hr style="margin: 10px 0; border: none; border-top: 1px solid #eee;" />
      <div style="display: flex; gap: 8px;">
        <input type="text" id="new-profile-name" placeholder="Tên hộ kinh doanh mới..." style="flex: 1; padding: 8px; border-radius: 8px; border: 1px solid #ccc;" />
        <button id="add-profile-btn" class="btn btn-small">Thêm mới</button>
      </div>
    </div>
    <div class="modal-actions">
      <button class="btn modal-close-btn" id="profile-modal-close">Đóng</button>
    </div>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  const listContainer = document.getElementById("profile-list-container");
  renderProfileList(listContainer);

  document.getElementById("add-profile-btn").onclick = async () => {
    const input = document.getElementById("new-profile-name");
    const name = input.value.trim();
    if (name) {
      const newId = generateId();
      globalState.profiles.push({ id: newId, name: name });
      await saveGlobal();
      updateProfileSelector();
      renderProfileList(listContainer);
      input.value = "";
      alert(`Đã tạo hồ sơ: ${name}. Bạn có thể chọn hộ này ở bản chọn phía trên.`);
    }
  };

  document.getElementById("profile-modal-close").onclick = () => document.body.removeChild(overlay);
  overlay.onclick = (e) => { if (e.target === overlay) document.body.removeChild(overlay); };
}

// Excel Export
const exportExcelBtn = document.getElementById("exportExcelBtn");
exportExcelBtn.addEventListener("click", () => {
  const activeTab = document.querySelector(".tab-bar button.active");
  if (!activeTab) return;
  const formId = activeTab.dataset.form;
  const form = forms.find(f => f.id === formId);

  const data = (state.rows[formId] || []).map(r => {
    if (r.isNote) return { [form.columns[0].label]: r.value };
    const cleanRow = {};
    form.columns.forEach(col => {
      cleanRow[col.label] = r[col.key];
    });
    return cleanRow;
  });

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, form.code);
  XLSX.writeFile(wb, `${form.code}_Export.xlsx`);
});

// Final Initialization
(async () => {
  await loadState();
  renderForms();
})();

// Add "Create Sample Data" Button
const headerActions = document.querySelector(".header-actions");
if (headerActions) {
  const sampleBtn = document.createElement("button");
  sampleBtn.className = "btn";
  sampleBtn.style.background = "#6f6a62"; // Secondary color
  sampleBtn.style.marginRight = "10px";
  sampleBtn.textContent = "Tạo dữ liệu mẫu";
  sampleBtn.onclick = async () => {
    if (confirm("Thao tác này sẽ xóa dữ liệu Sổ Kho (S2d) hiện tại và tạo dữ liệu mẫu. Bạn có chắc chắn không?")) {
      state.rows["s2d"] = [
        {
          soHieu: "PN001",
          ngayThang: "01/01/2026",
          dienGiai: "Tồn đầu kỳ: Xi măng Hà Tiên",
          donVi: "Bao",
          donGia: "",
          nhapSoLuong: "",
          nhapThanhTien: "",
          xuatSoLuong: "",
          xuatThanhTien: "",
          tonSoLuong: "50",
          tonThanhTien: "5.000.000",
          ghiChu: ""
        },
        {
          soHieu: "PN002",
          ngayThang: "02/01/2026",
          dienGiai: "Nhập mua: Cát vàng",
          donVi: "m3",
          donGia: "350.000",
          nhapSoLuong: "10",
          nhapThanhTien: "",
          xuatSoLuong: "",
          xuatThanhTien: "",
          tonSoLuong: "",
          tonThanhTien: "",
          ghiChu: ""
        },
        {
          soHieu: "PN003",
          ngayThang: "03/01/2026",
          dienGiai: "Nhập mua: Gạch ống",
          donVi: "Viên",
          donGia: "1.200",
          nhapSoLuong: "5.000",
          nhapThanhTien: "",
          xuatSoLuong: "",
          xuatThanhTien: "",
          tonSoLuong: "",
          tonThanhTien: "",
          ghiChu: ""
        }
      ];
      calculateS2d(state.rows["s2d"]);
      await saveState();
      renderForms();
      alert("Đã tạo dữ liệu mẫu thành công!");
    }
  };
  // Insert before Print button
  headerActions.insertBefore(sampleBtn, headerActions.firstChild);
}

// Keep core logic inside loadState or separate init, but avoid global side effects with await
// I'll remove the global auto-inject and move it inside loadState if needed.
// For now, let's just make it a comment to prevent sync fetch errors.
/*
if (!state.rows["s2d"] || state.rows["s2d"].length === 0) {
  // ...
}
*/

renderForms();

const printBtn = document.getElementById("printBtn");
if (printBtn) {
  printBtn.addEventListener("click", () => {
    window.print();
  });
}

// --- BACKUP & RESTORE FUNCTIONALITY ---
async function restoreDataFromFile(file) {
  const reader = new FileReader();
  reader.onload = async (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (data && data.rows) {
        if (confirm("Khôi phục dữ liệu này sẽ GHI ĐÈ toàn bộ dữ liệu hiện tại. Bạn có chắc chắn?")) {
          state.rows = data.rows;
          state.fields = data.fields || state.fields;
          await saveState();

          // Recalculate S2d after restore
          if (state.rows["s2d"]) {
            calculateS2d(state.rows["s2d"]);
          }

          renderForms();
          alert("Khôi phục dữ liệu thành công!");
        }
      } else {
        alert("File không hợp lệ. Vui lòng chọn file backup đúng định dạng.");
      }
    } catch (err) {
      alert("Lỗi đọc file: " + err.message);
    }
  };
  reader.readAsText(file);
}

function backupDataToFile() {
  const dataStr = JSON.stringify(state, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  const now = new Date();
  const filename = `S2-HKD_Backup_${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}.json`;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  alert(`Đã tải về file backup: ${filename}`);
}



// Add Backup/Restore Buttons to Header
const headerActions2 = document.querySelector(".header-actions");
if (headerActions2) {
  // Backup Button
  const backupBtn = document.createElement("button");
  backupBtn.className = "btn";
  backupBtn.style.background = "#4a90a4";
  backupBtn.style.marginRight = "10px";
  backupBtn.textContent = "💾 Sao lưu";
  backupBtn.onclick = backupDataToFile;
  headerActions2.insertBefore(backupBtn, headerActions2.firstChild);

  // Restore Button (File Input)
  const restoreBtn = document.createElement("button");
  restoreBtn.className = "btn";
  restoreBtn.style.background = "#6f6a62";
  restoreBtn.style.marginRight = "10px";
  restoreBtn.textContent = "📂 Khôi phục";

  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = ".json";
  fileInput.style.display = "none";
  fileInput.onchange = (e) => {
    if (e.target.files[0]) {
      restoreDataFromFile(e.target.files[0]);
      e.target.value = ""; // Reset for next use
    }
  };

  restoreBtn.onclick = () => fileInput.click();
  headerActions2.insertBefore(restoreBtn, headerActions2.firstChild);
  headerActions2.appendChild(fileInput);
}
