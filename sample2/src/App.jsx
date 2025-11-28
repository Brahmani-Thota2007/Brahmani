import React, { useState } from 'react';

// 1. Predefined Array (Data)
const PRODUCT_DATA = [
    { id: 1, name: 'Notebook', price: 15, category: 'Stationery' },
    { id: 2, name: 'Laptop Pro', price: 1200, category: 'Electronics' },
    { id: 3, name: 'Backpack', price: 45, category: 'Bags' },
    { id: 4, name: 'Pen Set', price: 8, category: 'Stationery' },
    { id: 5, name: 'Wireless Mouse', price: 30, category: 'Electronics' },
    { id: 6, name: 'Tote Bag', price: 25, category: 'Bags' },
    { id: 7, name: 'Tablet', price: 400, category: 'Electronics' },
    { id: 8, name: 'Eraser', price: 2, category: 'Stationery' },
];

const ProductFilterPage = () => {
    // 2. Use useState to manage the selected category
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Extract all unique categories for the filter buttons
    const categories = ['All', ...new Set(PRODUCT_DATA.map(p => p.category))];

    // 3. Filter Logic: Determine which products to display
    const filteredProducts = PRODUCT_DATA.filter(product => {
        if (selectedCategory === 'All') {
            return true;
        }
        return product.category === selectedCategory;
    });

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h2>Product Catalog</h2>

            {/* Filter Buttons/Dropdown */}
            <div style={{ marginBottom: '20px' }}>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        style={{
                            marginRight: '10px',
                            padding: '8px 15px',
                            cursor: 'pointer',
                            backgroundColor: selectedCategory === cat ? '#007bff' : '#f0f0f0',
                            color: selectedCategory === cat ? 'white' : 'black',
                            border: '1px solid #ccc',
                            borderRadius: '4px'
                        }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Product List Display */}
            <div className="product-list">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map(product => (
                        <div key={product.id} style={{ border: '1px solid #eee', padding: '15px', marginBottom: '10px', borderRadius: '5px' }}>
                            <h3 style={{ margin: '0 0 5px 0' }}>{product.name}</h3>
                            <p style={{ margin: '0' }}>
                                **Price:** ${product.price} | **Category:** {product.category}
                            </p>
                        </div>
                    ))
                ) : (
                    <p>No products found in this category.</p>
                )}
            </div>
        </div>
    );
};

export default ProductFilterPage;