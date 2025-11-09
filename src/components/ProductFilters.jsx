import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters, setSort, setSearch, selectFilters, selectSort, selectSearch } from '../features/products/productsSlice';

export default function ProductFilters({ products }) {
  const dispatch = useDispatch();
  const filters = useSelector(selectFilters);
  const sort = useSelector(selectSort);
  const search = useSelector(selectSearch);
  const [brands, setBrands] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });

  useEffect(() => {
    // Get unique brands from products
    const uniqueBrands = [...new Set(products.map(product => product.brand))];
    setBrands(uniqueBrands);

    // Get price range from products
    const prices = products.map(product => product.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    setPriceRange({ min: minPrice, max: maxPrice });
  }, [products]);

  const handleBrandChange = (brand) => {
    const updatedBrands = filters.brand.includes(brand)
      ? filters.brand.filter(b => b !== brand)
      : [...filters.brand, brand];
    dispatch(setFilters({ ...filters, brand: updatedBrands }));
  };

  const handlePriceChange = (e) => {
    const { name, value } = e.target;
    dispatch(setFilters({
      ...filters,
      priceRange: { ...filters.priceRange, [name]: parseFloat(value) || 0 }
    }));
  };

  const handleSortChange = (e) => {
    const [type, order] = e.target.value.split('-');
    dispatch(setSort({ type, order }));
  };

  const handleSearchChange = (e) => {
    dispatch(setSearch(e.target.value));
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-4">
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleSearchChange}
          className="w-full p-2 border rounded"
        />
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-2">Sort By</h3>
        <select
          value={`${sort.type}-${sort.order}`}
          onChange={handleSortChange}
          className="w-full p-2 border rounded"
        >
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating-desc">Rating: High to Low</option>
        </select>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-2">Price Range</h3>
        <div className="flex gap-2">
          <input
            type="number"
            name="min"
            value={filters.priceRange.min}
            onChange={handlePriceChange}
            min={priceRange.min}
            max={priceRange.max}
            className="w-1/2 p-2 border rounded"
            placeholder="Min"
          />
          <input
            type="number"
            name="max"
            value={filters.priceRange.max}
            onChange={handlePriceChange}
            min={priceRange.min}
            max={priceRange.max}
            className="w-1/2 p-2 border rounded"
            placeholder="Max"
          />
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Brands</h3>
        <div className="space-y-2">
          {brands.map(brand => (
            <label key={brand} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.brand.includes(brand)}
                onChange={() => handleBrandChange(brand)}
                className="mr-2"
              />
              {brand}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}