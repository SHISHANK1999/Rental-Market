import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';
import { getProductsByCategory, productsData } from '../data/productsData';

const CategoryPage = () => {
  const { categoryName } = useParams();
  const [activeSubcategory, setActiveSubcategory] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    // Set initial active subcategory based on categoryName
    const formattedCategory = categoryName
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    // Check if it's a valid subcategory, otherwise show all products
    const subcategories = ['Fabrication', 'Furniture', 'Decor', 'Lighting', 'Security', 'Catering'];
    if (subcategories.includes(formattedCategory)) {
      setActiveSubcategory(formattedCategory);
    } else {
      setActiveSubcategory('Fabrication');
    }
  }, [categoryName]);

  useEffect(() => {
    if (activeSubcategory) {
      const products = getProductsByCategory(activeSubcategory);
      setFilteredProducts(products);
    }
  }, [activeSubcategory]);

  const handleSubcategoryClick = (subcategory) => {
    setActiveSubcategory(subcategory);
  };

  // Get display name from URL
  const displayName = categoryName
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <div className="min-h-screen bg-slate-50 py-6">
      <div className="mx-auto max-w-7xl px-4">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{displayName}</h1>
          <p className="mt-1 text-sm text-slate-500">
            Browse and rent products for your event
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="flex flex-col gap-6 md:flex-row">
          {/* Left Sidebar */}
          <Sidebar
            activeSubcategory={activeSubcategory}
            onSubcategoryClick={handleSubcategoryClick}
          />

          {/* Right Main Content - Product Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white">
                <p className="text-lg font-medium text-slate-500">No products found</p>
                <p className="text-sm text-slate-400">Try selecting a different category</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;

