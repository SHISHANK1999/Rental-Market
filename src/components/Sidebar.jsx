import { subcategories } from '../data/productsData';

const Sidebar = ({ activeSubcategory, onSubcategoryClick }) => {
  return (
    <aside className="w-full md:w-1/4 md:sticky md:top-20 md:h-[calc(100vh-5rem)] md:overflow-y-auto">
      <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
        <h3 className="mb-3 text-lg font-semibold text-slate-900">Categories</h3>
        <nav className="space-y-1">
          {subcategories.map((subcategory) => (
            <button
              key={subcategory}
              onClick={() => onSubcategoryClick(subcategory)}
              className={`w-full rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${activeSubcategory === subcategory
                  ? 'bg-brand text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
            >
              {subcategory}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;

