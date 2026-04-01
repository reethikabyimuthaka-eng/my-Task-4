// Toggle between Login and Register
function toggleAuth() {
    const title = document.getElementById('auth-title');
    title.innerText = title.innerText === 'Login' ? 'Register' : 'Login';
}

// Simple Login Simulation
document.getElementById('auth-form').addEventListener('submit', (e) => {
    e.preventDefault();
    // In a real app, you'd validate with a fetch() call here
    document.getElementById('auth-section').classList.add('hidden');
    document.getElementById('main-dashboard').classList.remove('hidden');
});

// Logout
function logout() {
    location.reload();
}

// Step 3: Implement CRUD Module (Adding Items)
const items = ['Product A', 'Product B'];
const listElement = document.getElementById('item-list');

function renderItems() {
    listElement.innerHTML = items.map((item, index) => `
        <li style="display:flex; justify-content:space-between; margin-bottom:10px;">
            ${item} 
            <button onclick="deleteItem(${index})" style="color:red; border:none; background:none; cursor:pointer;">Delete</button>
        </li>
    `).join('');
}

function addItem() {
    const newItem = prompt("Enter item name:");
    if (newItem) {
        items.push(newItem);
        renderItems();
    }
}

function deleteItem(index) {
    items.splice(index, 1);
    renderItems();
}

// Initialize
renderItems();