import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// 1. READ: Fetch Products
export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const response = await axios.get("https://dummyjson.com/products");
  return response.data.products;
});

// 2. CREATE: Add Product
export const addProduct = createAsyncThunk("products/add", async (product) => {
  const response = await axios.post("https://dummyjson.com/products/add", product);
  // DummyJSON hamesha naya ID deta hai, par state update ke liye hum wahi use karenge
  return response.data; 
});

// 3. UPDATE: Edit Product
export const updateProduct = createAsyncThunk("products/update", async ({ id, data }) => {
  const response = await axios.put(`https://dummyjson.com/products/${id}`, data);
  return response.data; // Updated product return karega
});

// 4. DELETE: Delete Product
export const deleteProduct = createAsyncThunk("products/delete", async (id) => {
  await axios.delete(`https://dummyjson.com/products/${id}`);
  return id;
});

const productSlice = createSlice({
  name: "products",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      // Add (Create)
      .addCase(addProduct.fulfilled, (state, action) => {
        state.items.unshift(action.payload); // Naye item ko list ke upar (top) add karo
      })
      // Update (Edit)
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload; // Purane item ko naye se replace karo
        }
      })
      // Delete
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export default productSlice.reducer;