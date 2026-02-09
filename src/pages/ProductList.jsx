import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, deleteProduct, addProduct, updateProduct } from "../features/productSlice";
import { useNavigate } from "react-router-dom";

const ProductList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((state) => state.products);
  const { token } = useSelector((state) => state.auth);

  // Form State
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false); // Pata chalega ki add kar rahe hain ya edit
  const [currentId, setCurrentId] = useState(null);  // Edit karte waqt ID store karega
  
  // Form Data State
  const [formData, setFormData] = useState({ title: "", price: "" });

  useEffect(() => {
    if (!token) navigate("/");
    else if (items.length === 0) dispatch(fetchProducts());
  }, [token, dispatch, navigate, items.length]);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Convert USD to INR (Approx 1$ = 83₹)
  const convertToINR = (price) => {
    return Math.floor(price * 83).toLocaleString('en-IN');
  };

  // 1. ADD NEW BUTTON CLICK
  const handleAddNew = () => {
    setFormData({ title: "", price: "" }); // Form clear karo
    setIsEditing(false);
    setShowForm(true);
  };

  // 2. EDIT BUTTON CLICK
  const handleEdit = (product) => {
    setFormData({ title: product.title, price: product.price });
    setCurrentId(product.id);
    setIsEditing(true);
    setShowForm(true);
    window.scrollTo(0, 0); // Scroll to top taaki form dikhe
  };

  // 3. DELETE BUTTON CLICK
  const handleDelete = (id) => {
    if (window.confirm("Kya aap sure hain ki is item ko delete karna chahte hain?")) {
      dispatch(deleteProduct(id));
    }
  };

  // 4. FORM SUBMIT (Create & Update Logic)
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isEditing) {
      // Update Call
      dispatch(updateProduct({ id: currentId, data: formData }));
      alert("Product Updated Successfully!");
    } else {
      // Create Call
      dispatch(addProduct(formData));
      alert("New Product Added Successfully!");
    }
    
    setShowForm(false); // Form band karo
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="text-primary">📦 Product Inventory</h2>
        <button onClick={handleAddNew} className="btn btn-success">
           + Add New Product
        </button>
      </div>

      {/* FORM SECTION (Sirf tab dikhega jab showForm true ho) */}
      {showForm && (
        <div className="card p-4 mb-4 bg-light shadow-sm">
          <h4>{isEditing ? "Edit Product" : "Add New Indian Product"}</h4>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Product Name</label>
              <input 
                type="text" 
                name="title" 
                className="form-control" 
                placeholder="Ex: Tata Tea Gold"
                value={formData.title} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Price ($ in API, converted to ₹ below)</label>
              <input 
                type="number" 
                name="price" 
                className="form-control" 
                placeholder="Enter price in USD (Ex: 10)"
                value={formData.price} 
                onChange={handleChange} 
                required 
              />
              <small className="text-muted">Approx Value in INR: ₹{formData.price ? convertToINR(formData.price) : 0}</small>
            </div>
            <button type="submit" className="btn btn-primary me-2">
              {isEditing ? "Update Product" : "Save Product"}
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary">
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* TABLE SECTION */}
      <div className="table-responsive">
        <table className="table table-hover table-bordered">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Product Name</th>
              <th>Price (INR)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.title}</td>
                {/* Yahan Price ko INR me convert karke dikhaya */}
                <td className="fw-bold text-success">₹ {convertToINR(product.price)}</td>
                <td>
                  <button 
                    onClick={() => handleEdit(product)} 
                    className="btn btn-sm btn-warning me-2"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(product.id)} 
                    className="btn btn-sm btn-danger"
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
};

export default ProductList;