const API_URL = 'https://fakestoreapi.com/products';
let allProducts = [];
let cartCount = 0;

// DOM Elements
const productContainer = document.getElementById('product-container');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const sortFilter = document.getElementById('sort-filter');
const loader = document.getElementById('loader');
const errorMessage = document.getElementById('error-message');
const cartCountDisplay = document.getElementById('cart-count');

// Initialize App
document.addEventListener('DOMContentLoaded', fetchProducts);

// Task 1 & 7: Fetch Products with Try-Catch and Loader
async function fetchProducts() {
    loader.classList.remove('d-none');
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('API Failure');
        allProducts = await response.json();
        
        populateCategories(allProducts);
        renderProducts(allProducts);
    } catch (error) {
        errorMessage.classList.remove('d-none');
    } finally {
        loader.classList.add('d-none');
    }
}

// Task 8: Reusable Rendering Function
function renderProducts(products) {
    productContainer.innerHTML = '';
    products.forEach(product => {
        const col = document.createElement('div');
        col.className = 'col-12 col-md-6 col-lg-4';
        col.innerHTML = `
            <div class="card shadow-sm">
                <img src="${product.image}" class="card-img-top" alt="${product.title}">
                <div class="card-body d-flex flex-column">
                    <h6 class="card-title text-truncate">${product.title}</h6>
                    <p class="text-muted small mb-1">${product.category}</p>
                    <h5 class="mt-auto mb-3">$${product.price}</h5>
                    <div class="d-flex justify-content-between">
                        <button class="btn btn-outline-info btn-sm" onclick="showDetails(${product.id})">View Details</button>
                        <button class="btn btn-success btn-sm" onclick="addToCart()">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
        productContainer.appendChild(col);
    });
}

// Task 2: Extract Categories & Populate Dropdown
function populateCategories(products) {
    const categories = [...new Set(products.map(p => p.category))];
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        categoryFilter.appendChild(option);
    });
}

// Task 4: Product Detail View (Modal)
function showDetails(productId) {
    const product = allProducts.find(p => p.id === productId);
    document.getElementById('modal-title').textContent = product.title;
    document.getElementById('modal-desc').textContent = product.description;
    document.getElementById('modal-price').textContent = `$${product.price}`;
    document.getElementById('modal-rating').textContent = `${product.rating.rate} (${product.rating.count} reviews)`;
    
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

// Task 6: Add to Cart Logic
function addToCart() {
    cartCount++;
    cartCountDisplay.textContent = cartCount;
}

// Combine Search, Filter, and Sort (Tasks 2, 3, 5)
function applyFilters() {
    let filtered = [...allProducts];

    // Search (Case Insensitive)
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(p => p.title.toLowerCase().includes(searchTerm));
    }

    // Category
    const category = categoryFilter.value;
    if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }

    // Sort
    const sortValue = sortFilter.value;
    if (sortValue === 'low-high') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'high-low') {
        filtered.sort((a, b) => b.price - a.price);
    }

    renderProducts(filtered);
}

// Event Listeners for Interaction
searchInput.addEventListener('input', applyFilters);
categoryFilter.addEventListener('change', applyFilters);
sortFilter.addEventListener('change', applyFilters);