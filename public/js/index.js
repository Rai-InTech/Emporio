// Home Page specific logic

document.addEventListener('DOMContentLoaded', async () => {
    const featuredContainer = document.getElementById('featured-products-container');
    
    if (featuredContainer) {
        try {
            // Fetch products from API
            const response = await fetch('/api/products');
            const data = await response.json();
            
            if (data.success) {
                // Get just first 4 products for featured section
                const featuredProducts = data.data.slice(0, 4);
                
                if (featuredProducts.length === 0) {
                    featuredContainer.innerHTML = '<p style="grid-column: 1/-1; text-align:center;">No products available.</p>';
                    return;
                }

                // Render products
                featuredContainer.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
            } else {
                featuredContainer.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color: red;">Failed to load products.</p>';
            }
        } catch (error) {
            console.error('Error fetching featured products:', error);
            featuredContainer.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color: red;">Error connecting to server.</p>';
        }
    }
});
