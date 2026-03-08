// Import the CSS styling
import "./App.css";

// Import the ProductList component
import ProductList from "./components/ProductList";

// Main application component
function App() {
  return (
    // Main container of the application
    <div className="app">
      
      {/* Main title of the application */}
      <h1>Static Product List</h1>

      {/* Render the ProductList component */}
      <ProductList />

    </div>
  );
}

// Export App component
export default App;