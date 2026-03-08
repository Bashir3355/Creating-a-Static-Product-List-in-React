// Static array containing product data
const products = [
  {
    id: 1, // Unique identifier used as the React key
    name: "Laptop", // Product name
    description: "High-performance laptop for professionals.", // Product description
    price: 1200, // Product price
  },
  {
    id: 2,
    name: "Phone",
    description: "Smartphone with a sharp display and fast processor.",
    price: 800,
  },
  {
    id: 3,
    name: "Headphones",
    description: "Wireless headphones with clear sound.",
    price: 150,
  },
  {
    id: 4,
    name: "Keyboard",
    description: "Mechanical keyboard for typing and gaming.",
    price: 90,
  },
];

// React component responsible for displaying the product list
function ProductList() {
  return (
    // Container for the entire product list
    <div className="product-list">
      
      {/* Section title */}
      <h2>Product List</h2>

      {/* map() loops through the products array and renders JSX for each product */}
      {products.map((product) => (
        
        // Each product card must have a unique key (using product.id)
        <div className="product-card" key={product.id}>
          
          {/* Display the product name */}
          <h3>{product.name}</h3>

          {/* Display the product description */}
          <p>{product.description}</p>

          {/* Display the product price */}
          <p className="price">${product.price}</p>

        </div>
      ))}
    </div>
  );
}

// Export the component so it can be used in App.jsx
export default ProductList;