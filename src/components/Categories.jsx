import { useNavigate } from 'react-router-dom';
import categoriesData from "../data/categoriesData";

const Categories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryTitle) => {
    // Convert category title to URL-friendly format
    const categorySlug = categoryTitle.toLowerCase().replace(/\s+/g, '-');
    navigate(`/category/${categorySlug}`);
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-7 sm:mb-10">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Explore Event Categories</h2>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Everything you need to plan, build, and execute exceptional events.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {categoriesData.map((category) => (
            <article
              key={category.id}
              onClick={() => handleCategoryClick(category.title)}
              className="group cursor-pointer rounded-xl border border-slate-100 bg-white p-4 shadow-soft transition duration-300 hover:-translate-y-1 hover:scale-[1.02]"
            >
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-2xl">
                {category.icon}
              </div>
              <h3 className="text-sm font-semibold text-slate-800 sm:text-base">{category.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
