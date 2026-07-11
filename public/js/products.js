// Shop Page specific logic

document.addEventListener('DOMContentLoaded', async () => {
    const productsContainer = document.getElementById('all-products-container');
    const categoryLinks = document.querySelectorAll('#category-filter a');
    let allProducts = [];

    // Parse URL for category param
    const urlParams = new URLSearchParams(window.location.search);
    const initialCategory = urlParams.get('category');

    const renderProducts = (productsToRender) => {
        if (productsToRender.length === 0) {
            productsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 40px 0;">No products found for this category.</p>';
            return;
        }
        productsContainer.innerHTML = productsToRender.map(product => createProductCard(product)).join('');
    };

    const filterProducts = (category) => {
        // Update active class
        categoryLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.category === category || (!category && link.dataset.category === 'all')) {
                link.classList.add('active');
            }
        });

        // Filter data
        if (!category || category === 'all') {
            renderProducts(allProducts);
        } else {
            const filtered = allProducts.filter(p => p.category === category);
            renderProducts(filtered);
        }
    };

    if (productsContainer) {
        try {
            // Fetch all products from API
            const response = await fetch('/api/products');
            const data = await response.json();
            
            if (data.success) {
                allProducts = data.data;
                
                // Filter if category is in URL, else show all
                filterProducts(initialCategory || 'all');
            } else {
                productsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color: red;">Failed to load products.</p>';
            }
        } catch (error) {
            console.error('Error fetching products:', error);
            productsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color: red;">Error connecting to server.</p>';
        }
    }

    // Category click events
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = e.target.dataset.category;
            
            // Update URL without reloading
            const newUrl = category === 'all' ? '/products' : `/products?category=${category}`;
            window.history.pushState({path: newUrl}, '', newUrl);
            
            filterProducts(category);
        });
    });
});
