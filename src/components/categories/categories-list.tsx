import { useLanguage } from "@/context/LanguageContext";
import type { Category } from "@/models/product.model";
import { getCategories } from "@/services/categories";
import { useEffect, useState } from "react";

export function CategoriesList() {
    const [categories, setCategories] = useState<Category[]>([]);
    const t = useLanguage().t;
    const { language } = useLanguage();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCategories = async () => {
           setLoading(true);
           try {
               const data = await getCategories();
               setCategories(data);
               setError(null);
               setLoading(false);
           } catch (error) {
               setError(t.home.categoriesError);
               setCategories([]);
               setLoading(false);
           } finally {
               setLoading(false);
           }
       }
        void fetchCategories();
        return () => { }
        
    }, [t.home.categoriesError]);

    return (
        <div>
            <h1>Categories List</h1>
        </div>
    )
}