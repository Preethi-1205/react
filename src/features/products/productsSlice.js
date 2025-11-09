import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  status: 'idle',
  error: null,
  filters: {
    brand: [],
    priceRange: { min: 0, max: Infinity }
  },
  sort: {
    type: 'price',
    order: 'asc'
  },
  search: '',
  currentPage: 1,
  itemsPerPage: 8
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.items = action.payload;
      state.status = 'succeeded';
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setSort: (state, action) => {
      state.sort = action.payload;
    },
    setSearch: (state, action) => {
      state.search = action.payload;
      state.currentPage = 1; // Reset to first page on search
    },
    setPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setStatus: (state, action) => {
      state.status = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.status = 'failed';
    }
  }
});

export const { 
  setProducts, 
  setFilters, 
  setSort, 
  setSearch, 
  setPage, 
  setStatus, 
  setError 
} = productsSlice.actions;

export const selectProducts = state => state.products.items;
export const selectFilters = state => state.products.filters;
export const selectSort = state => state.products.sort;
export const selectSearch = state => state.products.search;
export const selectCurrentPage = state => state.products.currentPage;
export const selectItemsPerPage = state => state.products.itemsPerPage;
export const selectStatus = state => state.products.status;
export const selectError = state => state.products.error;

export default productsSlice.reducer;