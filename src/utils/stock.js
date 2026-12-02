export const LOW_STOCK = 10;

/** Stock is tracked only when the backend sends a number; mock data and untracked products have none. */
export const stockState = (p) => {
    const tracked = p?.stock !== null && p?.stock !== undefined;
    return {
        tracked,
        out: tracked && p.stock <= 0,
        low: tracked && p.stock > 0 && p.stock <= LOW_STOCK,
        max: tracked ? Math.max(p.stock, 0) : Infinity,
    };
};