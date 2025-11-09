import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductFilters from '../components/ProductFilters';
import Pagination from '../components/Pagination';
import {
  selectProducts,
  selectFilters,
  selectSort,
  selectSearch,
  selectCurrentPage,
  selectItemsPerPage,
  setProducts,
  setFilters,
  setSort,
  setSearch,
  setPage
} from '../features/products/productsSlice';

export default function ProductList() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const products = useSelector(selectProducts);
  const filters = useSelector(selectFilters);
  const sort = useSelector(selectSort);
  const search = useSelector(selectSearch);
  const currentPage = useSelector(selectCurrentPage);
  const itemsPerPage = useSelector(selectItemsPerPage);

  // Load products from JSON file
  useEffect(() => {
    fetch('/data/products.json')
      .then(response => response.json())
      .then(data => dispatch(setProducts(data)))
      .catch(error => console.error('Error loading products:', error));
  }, [dispatch]);

  // Sync URL params with state
  useEffect(() => {
    const params = Object.fromEntries(searchParams);
    
    if (params.brands) dispatch(setFilters({ ...filters, brand: params.brands.split(',') }));
    if (params.minPrice) dispatch(setFilters({ ...filters, priceRange: { ...filters.priceRange, min: parseFloat(params.minPrice) } }));
    if (params.maxPrice) dispatch(setFilters({ ...filters, priceRange: { ...filters.priceRange, max: parseFloat(params.maxPrice) } }));
    if (params.sort) {
      const [type, order] = params.sort.split('-');
      dispatch(setSort({ type, order }));
    }
    if (params.search) dispatch(setSearch(params.search));
    if (params.page) dispatch(setPage(parseInt(params.page)));
  }, []);

  // Update URL params when state changes
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (filters.brand.length > 0) params.set('brands', filters.brand.join(','));
    if (filters.priceRange.min > 0) params.set('minPrice', filters.priceRange.min);
    if (filters.priceRange.max < Infinity) params.set('maxPrice', filters.priceRange.max);
    params.set('sort', `${sort.type}-${sort.order}`);
    if (search) params.set('search', search);
    if (currentPage > 1) params.set('page', currentPage);
    
    setSearchParams(params);
  }, [filters, sort, search, currentPage]);

  // Apply filters and sort to products
  const filteredAndSortedProducts = useMemo(() => {
    return products
      .filter(product => {
        const matchesBrand = filters.brand.length === 0 || filters.brand.includes(product.brand);
        const matchesPrice = product.price >= filters.priceRange.min && product.price <= filters.priceRange.max;
        const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) ||
                            product.brand.toLowerCase().includes(search.toLowerCase());
        return matchesBrand && matchesPrice && matchesSearch;
      })
      .sort((a, b) => {
        if (sort.type === 'price') {
          return sort.order === 'asc' ? a.price - b.price : b.price - a.price;
        }
        // rating sort is always descending
        return b.rating - a.rating;
      });
  }, [products, filters, sort, search]);

  // Paginate products
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedProducts, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);

  const handlePageChange = (page) => {
    dispatch(setPage(page));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <ProductFilters products={products} />
        </div>
        <div className="md:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </div>
    </div>
  );
}