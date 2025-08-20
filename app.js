// Firebase configuration
const firebaseConfig = {
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "YOUR_FIREBASE_AUTH_DOMAIN",
    projectId: "YOUR_FIREBASE_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Global variables
let currentItemId = null;
const API_BASE_URL = 'https://api.restful-api.dev/objects';

// DOM Elements
const itemsList = document.getElementById('itemsList');
const loading = document.getElementById('loading');
const loginBtn = document.getElementById('loginBtn');
const itemModal = new bootstrap.Modal(document.getElementById('itemModal'));
const itemForm = document.getElementById('itemForm');
const modalTitle = document.getElementById('modalTitle');
const saveBtn = document.getElementById('saveBtn');

// Event Listeners
document.addEventListener('DOMContentLoaded', initApp);
loginBtn.addEventListener('click', handleLogin);
saveBtn.addEventListener('click', saveItem);

// Initialize the application
function initApp() {
    // Check if user is logged in
    firebase.auth().onAuthStateChanged(user => {
        if (user) {
            // User is signed in
            loginBtn.textContent = 'Logout';
            loginBtn.onclick = handleLogout;
            fetchItems();
        } else {
            // No user is signed in
            loginBtn.textContent = 'Login with Phone';
            loginBtn.onclick = handleLogin;
            showLoginModal();
        }
    });
}

// Handle phone number login
function handleLogin() {
    const phoneNumber = prompt('Please enter your phone number with country code (e.g., +1234567890):');
    if (!phoneNumber) return;

    const appVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container');
    
    firebase.auth().signInWithPhoneNumber(phoneNumber, appVerifier)
        .then(confirmationResult => {
            const code = prompt('Enter the OTP sent to your phone:');
            if (code) {
                return confirmationResult.confirm(code);
            }
        })
        .then(() => {
            alert('Successfully logged in!');
            fetchItems();
        })
        .catch(error => {
            console.error('Error during sign in:', error);
            alert('Error during sign in: ' + error.message);
        });
}

// Handle logout
function handleLogout() {
    firebase.auth().signOut()
        .then(() => {
            alert('Successfully logged out!');
            itemsList.innerHTML = '';
        })
        .catch(error => {
            console.error('Error signing out:', error);
        });
}

// Fetch all items from the API
async function fetchItems() {
    showLoading(true);
    try {
        const response = await fetch(API_BASE_URL);
        const items = await response.json();
        displayItems(items);
    } catch (error) {
        console.error('Error fetching items:', error);
        alert('Error fetching items. Please try again.');
    } finally {
        showLoading(false);
    }
}

// Display items in the list
function displayItems(items) {
    itemsList.innerHTML = '';
    
    if (items.length === 0) {
        itemsList.innerHTML = '<div class="text-center p-4">No items found. Add a new item to get started!</div>';
        return;
    }

    items.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'list-group-item';
        
        // Format the data for display
        let dataPreview = JSON.stringify(item.data || {});
        if (dataPreview.length > 50) {
            dataPreview = dataPreview.substring(0, 47) + '...';
        }

        itemElement.innerHTML = `
            <div class="d-flex flex-column">
                <strong>${item.name || 'Unnamed Item'}</strong>
                <small class="text-muted">ID: ${item.id}</small>
                <div class="json-viewer mt-1">${dataPreview}</div>
            </div>
            <div class="btn-group">
                <button class="btn btn-sm btn-outline-primary" onclick="editItem('${item.id}')">Edit</button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteItem('${item.id}')">Delete</button>
            </div>
        `;
        
        itemsList.appendChild(itemElement);
    });
}

// Show add item modal
function showAddModal() {
    currentItemId = null;
    document.getElementById('itemId').value = '';
    document.getElementById('itemName').value = '';
    document.getElementById('itemData').value = '{"key": "value"}';
    modalTitle.textContent = 'Add New Item';
    itemModal.show();
}

// Edit existing item
async function editItem(id) {
    showLoading(true);
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`);
        const item = await response.json();
        
        currentItemId = id;
        document.getElementById('itemId').value = id;
        document.getElementById('itemName').value = item.name || '';
        document.getElementById('itemData').value = JSON.stringify(item.data || {}, null, 2);
        
        modalTitle.textContent = 'Edit Item';
        itemModal.show();
    } catch (error) {
        console.error('Error fetching item:', error);
        alert('Error loading item details. Please try again.');
    } finally {
        showLoading(false);
    }
}

// Save item (create or update)
async function saveItem() {
    const name = document.getElementById('itemName').value.trim();
    const dataStr = document.getElementById('itemData').value.trim();
    
    // Validate inputs
    if (!name) {
        alert('Please enter a name for the item.');
        return;
    }
    
    let data;
    try {
        data = JSON.parse(dataStr);
    } catch (e) {
        alert('Invalid JSON format in the data field. Please enter valid JSON.');
        return;
    }
    
    const item = { name, data };
    const isEdit = !!currentItemId;
    
    showLoading(true);
    
    try {
        const url = isEdit ? `${API_BASE_URL}/${currentItemId}` : API_BASE_URL;
        const method = isEdit ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(item)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        itemModal.hide();
        fetchItems();
        alert(`Item ${isEdit ? 'updated' : 'created'} successfully!`);
    } catch (error) {
        console.error('Error saving item:', error);
        alert(`Error ${isEdit ? 'updating' : 'creating'} item. Please try again.`);
    } finally {
        showLoading(false);
    }
}

// Delete item
async function deleteItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) {
        return;
    }
    
    showLoading(true);
    
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        fetchItems();
        alert('Item deleted successfully!');
    } catch (error) {
        console.error('Error deleting item:', error);
        alert('Error deleting item. Please try again.');
    } finally {
        showLoading(false);
    }
}

// Show/hide loading indicator
function showLoading(show) {
    loading.style.display = show ? 'block' : 'none';
    itemsList.style.display = show ? 'none' : 'block';
}

// Show login modal (simple implementation)
function showLoginModal() {
    // In a real app, you would show a proper login modal
    console.log('Please log in to continue');
}

// Make functions available globally
window.editItem = editItem;
window.deleteItem = deleteItem;
window.showAddModal = showAddModal;
window.saveItem = saveItem;
