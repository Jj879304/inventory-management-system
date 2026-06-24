import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [newQuantity, setNewQuantity] = useState("");

  const fetchProducts = () => {
    fetch("http://localhost:3000/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async () => {
    await fetch("http://localhost:3000/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        category,
        quantity,
        price,
      }),
    });

    setName("");
    setCategory("");
    setQuantity("");
    setPrice("");

    fetchProducts();
  };

  const deleteProduct = async (id) => {
    await fetch(`http://localhost:3000/products/${id}`, {
      method: "DELETE",
    });

    fetchProducts();
  };

  const updateProduct = async (id) => {
    await fetch(`http://localhost:3000/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        quantity: newQuantity,
      }),
    });

    setEditingId(null);
    setNewQuantity("");

    fetchProducts();
  };

  const totalProducts = products.length;

  const totalInventoryValue = products.reduce(
    (total, product) =>
      total + product.quantity * product.price,
    0
  );

  const lowStockProducts = products.filter(
    (product) => product.quantity < 10
  ).length;

  return (
    <div className="container">
      <div className="header">
        <h1>Inventory Management System</h1>
        <p>
          Track products, stock levels and inventory value
        </p>
      </div>

      <div className="dashboard">
        <div className="card products-card">
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>

        <div className="card value-card">
          <h3>Inventory Value</h3>
          <p>R{totalInventoryValue.toFixed(2)}</p>
        </div>

        <div className="card lowstock-card">
          <h3>Low Stock Products</h3>
          <p>{lowStockProducts}</p>
        </div>
      </div>

      <div className="form-section">
        <h2>Add Product</h2>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button onClick={addProduct}>
          Add Product
        </button>
      </div>

      <div className="form-section">
        <h2>Products</h2>

        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <br />
        <br />

        <table className="products-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products
              .filter((product) =>
                product.name
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>

                  <td>{product.category}</td>

                  <td>
                    {product.quantity}

                    {product.quantity < 10 && (
                      <span className="low-stock">
                        ⚠ LOW
                      </span>
                    )}
                  </td>

                  <td>R{product.price}</td>

                  <td>
                    {editingId === product.id ? (
                      <>
                        <input
                          type="number"
                          value={newQuantity}
                          onChange={(e) =>
                            setNewQuantity(e.target.value)
                          }
                        />

                        <button
                          onClick={() =>
                            updateProduct(product.id)
                          }
                        >
                          Save
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingId(product.id);
                          setNewQuantity(
                            product.quantity
                          );
                        }}
                      >
                        Edit
                      </button>
                    )}

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteProduct(product.id)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;