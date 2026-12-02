import { useAsync } from '@/hooks/useAsync';
import { getCategories } from '@/services/productService';
import { categories as fallback } from '@/services/mockData';

/**
 * Categories for the storefront. Uses the live list from the API (so categories and photos added in the admin panel
 * show up), and only falls back to the built-in list if the server cannot be reached.
 */
export function useCategories() {
    const { data, loading, error } = useAsync(getCategories);
    if (data) return { categories: data, loading: false };
    if (loading) return { categories: [], loading: true };
    return { categories: error ? fallback : [], loading: false };
}