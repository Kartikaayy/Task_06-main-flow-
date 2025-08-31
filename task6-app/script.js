const form = document.getElementById("dataForm");
const typeSelect = document.getElementById("type");
const inputsDiv = document.getElementById("inputs");
const list = document.getElementById("list");

// Search elements
const searchBar = document.getElementById("searchBar");
const filterType = document.getElementById("filterType");

// Update modal elements
const updateModal = document.getElementById("updateModal");
const updateForm = document.getElementById("updateForm");
const updateInputsDiv = document.getElementById("updateInputs");
const updateTypeSelect = document.getElementById("updateType");
const updateIdField = document.getElementById("updateId");

const fields = {
    products: ["Name", "Category", "Price", "Quantity", "Description"],
    buyers: ["Name", "Email", "Phone", "Address"]
};

// -------- FORM RENDER --------
function renderForm(type) {
    inputsDiv.innerHTML = "";
    fields[type].forEach(f => {
        inputsDiv.innerHTML += `<input placeholder="${f}" name="${f}" required><br>`;
    });
}
renderForm("products");

typeSelect.addEventListener("change", e => {
    renderForm(e.target.value);
    loadData();
});

// -------- CREATE --------
form.addEventListener("submit", async e => {
    e.preventDefault();
    const type = typeSelect.value;
    const formData = new FormData(form);
    const data = {};
    formData.forEach((val, key) => data[key] = val);

    await fetch(`http://localhost:3000/${type}`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });
    form.reset();
    renderForm(type);
    loadData();
});

// -------- LOAD DATA --------
async function loadData(query = "") {
    let results = [];

    if (filterType.value === "all") {
        // search across both tables
        const [res1, res2] = await Promise.all([
            fetch(`http://localhost:3000/products?q=${encodeURIComponent(query)}`),
            fetch(`http://localhost:3000/buyers?q=${encodeURIComponent(query)}`)
        ]);
        const products = await res1.json();
        const buyers = await res2.json();

        results = [
            ...products.map(item => ({...item, __type: "products"})),
            ...buyers.map(item => ({...item, __type: "buyers"}))
        ];
    } else {
        const type = filterType.value;
        const url = query
            ? `http://localhost:3000/${type}?q=${encodeURIComponent(query)}`
            : `http://localhost:3000/${type}`;
        const res = await fetch(url);
        const items = await res.json();
        results = items.map(item => ({...item, __type: type}));
    }

    // Render list
    list.innerHTML = "";
    results.forEach(item => {
        list.innerHTML += `
          <li>
            <span><b>${item.__type.toUpperCase()}</b> | ${Object.values(item).join(" | ")}</span>
            <div>
              <button onclick="editRecord('${item.__type}', '${item.id}')">Edit</button>
              <button onclick="del('${item.__type}', '${item.id}')">Delete</button>
            </div>
          </li>`;
    });
}

// -------- DELETE --------
window.del = async function(type, id) {
    await fetch(`http://localhost:3000/${type}/${id}`, { method: "DELETE" });
    loadData();
};

// -------- EDIT --------
window.editRecord = async function(type, id) {
    const res = await fetch(`http://localhost:3000/${type}/${id}`);
    const item = await res.json();

    updateTypeSelect.value = type;
    updateIdField.value = id;

    // Render inputs
    updateInputsDiv.innerHTML = "";
    fields[type].forEach(f => {
        updateInputsDiv.innerHTML += `
            <input placeholder="${f}" name="${f}" value="${item[f] || ""}" required><br>`;
    });

    updateModal.style.display = "flex";
};

// -------- UPDATE SUBMIT --------
updateForm.addEventListener("submit", async e => {
    e.preventDefault();
    const type = updateTypeSelect.value;
    const id = updateIdField.value;

    const formData = new FormData(updateForm);
    const updatedData = {};
    formData.forEach((val, key) => updatedData[key] = val);

    await fetch(`http://localhost:3000/${type}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData)
    });

    closeUpdateModal();
    loadData();
});

window.closeUpdateModal = function() {
    updateModal.style.display = "none";
};

// -------- SEARCH --------
window.searchRecords = function() {
    const query = searchBar.value.trim();
    loadData(query);
};

window.resetSearch = function() {
    searchBar.value = "";
    filterType.value = "all";
    loadData();
};

// Initial load
loadData();
