import { useLanguage } from "@/context/LanguageContext";
import type { Category } from "@/models/product.model";
import { getCategories } from "@/services/categories";
import { getLocalizedText } from "@/utils/localized";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function CategoriesList() {
  const [categories, setCategories] = useState<Category[]>([]);
  const t = useLanguage().t;
  const { language } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchCategories() {
      setLoading(true);
      try {
        const data = await getCategories();
        setCategories(data);
        setError(null);
        setLoading(false);
      } catch (error) {
        if (controller.signal.aborted) return;
        setError(t.home.categoriesError);
        setCategories([]);
        setLoading(false);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    void fetchCategories();
    return () => controller.abort();
  }, [t.home.categoriesError]);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          {t.home.categoriesTitle}
        </h1>
        <p className="mt-2 text-sm text-neutral-600 md:text-base">
          {t.home.categoriesDescription}
        </p>
      </div>
      {error && <div className="text-red-500 text-sm">{error}</div>}
      {loading ? (
        <div className="text-neutral-600 text-sm">
          {t.home.categoriesLoading}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/categories/${category.id}`}
              className={`group relative overflow-hidden rounded-lg bg-neutral-100 transition-transform duration-300 hover:scale-105 ${
                index === categories.length - 1 ||
                index === categories.length - 2
                  ? "col-span-2"
                  : "col-span-1"
              }`}
            >
              <img
                src={category.image}
                alt={getLocalizedText(category.name, language)}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 group-hover:opacity-0 transition-opacity duration-300">
                <h2 className="text-white text-2xl font-bold tracking-tight md:text-3xl">
                  {getLocalizedText(category.name, language)}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
