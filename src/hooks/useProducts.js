import { useAsync } from './useAsync';
import { getProducts } from '@/services/productService';

export const useProducts = (params = {}) => useAsync(() => getProducts(params), [JSON.stringify(params)]);
