
class SearchFilter {
    constructor() {
        // Sample product data
        this.allProducts = [
            {
                id: 1,
                name: "Wireless Bluetooth Headphones",
                category: "electronics",
                price: 79.99,
                description: "High-quality wireless headphones with noise cancellation",
                image: "🎧"
            },
            {
                id: 2,
                name: "Cotton T-Shirt",
                category: "clothing",
                price: 24.99,
                description: "Comfortable 100% cotton t-shirt in various colors",
                image: "👕"
            },
            {
                id: 3,
                name: "JavaScript Programming Guide",
                category: "books",
                price: 39.99,
                description: "Complete guide to modern JavaScript programming",
                image: "📚"
            },
            {
                id: 4,
                name: "Smart Watch",
                category: "electronics",
                price: 199.99,
                description: "Feature-rich smartwatch with health monitoring",
                image: "⌚"
            },
            {
                id: 5,
                name: "Garden Plant Pot",
                category: "home",
                price: 15.99,
                description: "Decorative ceramic plant pot for indoor plants",
                image: "🪴"
            },
            {
                id: 6,
                name: "Wireless Mouse",
                category: "electronics",
                price: 29.99,
                description: "Ergonomic wireless mouse with precision tracking",
                image: "🖱️"
            },
            {
                id: 7,
                name: "Denim Jeans",
                category: "clothing",
                price: 59.99,
                description: "Classic fit denim jeans in premium quality",
                image: "👖"
            },
            {
                id: 8,
                name: "Cooking Recipe Book",
                category: "books",
                price: 29.99,
                description: "Collection of healthy and delicious recipes",
                image: "📖"
            },
            {
                id: 9,
                name: "LED Desk Lamp",
                category: "home",
                price: 42.99,
                description: "Adjustable LED desk lamp with multiple brightness levels",
                image: "💡"
            },
            {
                id: 10,
                name: "Bluetooth Speaker",
                category: "electronics",
                price: 65.99,
                description: "Portable Bluetooth speaker with powerful sound",
                image: "🔊"
            }
        ];

        this.filteredProducts = [...this.allProducts];
        this.currentFilters = {
            search: "",
            category: "",
            price: ""
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.renderProducts();
        this.updateResultsCount();
    }

    bindEvents() {
        // Search input
        const searchInput = document.getElementById('searchInput');
        const clearBtn = document.getElementById('clearBtn');

        searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
        clearBtn.addEventListener('click', () => this.clearSearch());

        // Filter controls
        document.getElementById('categoryFilter').addEventListener('change', (e) => 
            this.handleCategoryFilter(e.target.value)
        );
        document.getElementById('priceFilter').addEventListener('change', (e) => 
            this.handlePriceFilter(e.target.value)
        );

        // Reset button
        document.getElementById('resetBtn').addEventListener('click', () => this.resetFilters());
    }

    handleSearch(query) {
        this.currentFilters.search = query.toLowerCase().trim();

        // Show/hide clear button
        const clearBtn = document.getElementById('clearBtn');
        if (query.length > 0) {
            clearBtn.classList.add('visible');
        } else {
            clearBtn.classList.remove('visible');
        }

        // Debounce the search
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
            this.applyFilters();
        }, 300);
    }

    clearSearch() {
        const searchInput = document.getElementById('searchInput');
        searchInput.value = '';
        this.handleSearch('');
        searchInput.focus();
    }

    handleCategoryFilter(category) {
        this.currentFilters.category = category;
        this.applyFilters();
    }

    handlePriceFilter(priceRange) {
        this.currentFilters.price = priceRange;
        this.applyFilters();
    }

    applyFilters() {
        this.filteredProducts = this.allProducts.filter(product => {
            // Search filter
            if (this.currentFilters.search) {
                const searchTerm = this.currentFilters.search;
                const searchableText = `${product.name} ${product.category} ${product.description}`.toLowerCase();
                if (!searchableText.includes(searchTerm)) {
                    return false;
                }
            }

            // Category filter
            if (this.currentFilters.category && product.category !== this.currentFilters.category) {
                return false;
            }

            // Price filter
            if (this.currentFilters.price) {
                const [min, max] = this.parsePriceRange(this.currentFilters.price);
                if (product.price < min || (max && product.price > max)) {
                    return false;
                }
            }

            return true;
        });

        this.renderProducts();
        this.updateResultsCount();
    }

    parsePriceRange(priceRange) {
        if (priceRange === '100+') return [100, null];
        
        const [min, max] = priceRange.split('-').map(Number);
        return [min, max];
    }

    renderProducts() {
        const productsGrid = document.getElementById('productsGrid');
        const noResults = document.getElementById('noResults');

        if (this.filteredProducts.length === 0) {
            productsGrid.innerHTML = '';
            noResults.style.display = 'block';
            return;
        }

        noResults.style.display = 'none';

        productsGrid.innerHTML = this.filteredProducts.map(product => {
            const highlightedName = this.highlightSearchTerm(product.name);
            const highlightedDescription = this.highlightSearchTerm(product.description);

            return `
                <div class="product-card" onclick="searchFilter.viewProduct(${product.id})">
                    <div class="product-image">${product.image}</div>
                    <div class="product-content">
                        <div class="product-header">
                            <h3 class="product-name">${highlightedName}</h3>
                            <span class="product-price">$${product.price.toFixed(2)}</span>
                        </div>
                        <span class="product-category">${this.capitalizeFirst(product.category)}</span>
                        <p class="product-description">${highlightedDescription}</p>
                    </div>
                </div>
            `;
        }).join('');
    }

    highlightSearchTerm(text) {
        if (!this.currentFilters.search) return text;

        const regex = new RegExp(`(${this.escapeRegex(this.currentFilters.search)})`, 'gi');
        return text.replace(regex, '<span class="highlight">$1</span>');
    }

    escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    capitalizeFirst(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    updateResultsCount() {
        const resultsCount = document.getElementById('resultsCount');
        resultsCount.textContent = this.filteredProducts.length;
    }

    resetFilters() {
        // Reset all filter values
        this.currentFilters = {
            search: "",
            category: "",
            price: ""
        };

        
        document.getElementById('searchInput').value = '';
        document.getElementById('categoryFilter').value = '';
        document.getElementById('priceFilter').value = '';

        
        document.getElementById('clearBtn').classList.remove('visible');

        
        this.applyFilters();
    }

    viewProduct(productId) {
        const product = this.allProducts.find(product => product.id === productId);
        if (product) {
            alert(`Viewing: ${product.name}\nPrice: $${product.price}\nCategory: ${product.category}\n\n${product.description}`);
        }
    }
}

let searchFilter;
document.addEventListener('DOMContentLoaded', () => {
    searchFilter = new SearchFilter();
});




