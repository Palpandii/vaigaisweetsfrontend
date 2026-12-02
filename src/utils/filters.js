export function filterProducts(list, { q = '', category = '', sort = 'popular', limit } = {}) {
  const term = q.trim().toLowerCase();
  const out = list.filter((p) => (!category || p.category === category) && (!term || p.name.toLowerCase().includes(term)));
  const sorters = {
    popular: () => 0, // keeps the order of the price list
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
  };
  out.sort(sorters[sort] || sorters.popular);
  return limit ? out.slice(0, limit) : out;
}
