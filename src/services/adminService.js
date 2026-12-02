import api from './api';

const data = (p) => p.then((r) => r.data);
export const adminLogin = (email, password) => data(api.post('/auth/login', { email, password }));
export const getDashboard = () => data(api.get('/admin/dashboard'));
export const getCustomers = () => data(api.get('/admin/customers'));
export const deleteCustomer = (phone) => api.delete(`/admin/customers/${encodeURIComponent(phone)}`);
export const listProducts = () => data(api.get('/admin/products'));
export const saveProduct = (id, body) => data(id ? api.put(`/admin/products/${id}`, body) : api.post('/admin/products', body));
export const deleteProduct = (id) => api.delete(`/admin/products/${id}`);
export const listCategories = () => data(api.get('/admin/categories'));
export const saveCategory = (id, body) => data(id ? api.put(`/admin/categories/${id}`, body) : api.post('/admin/categories', body));
export const deleteCategory = (id) => api.delete(`/admin/categories/${id}`);
export const listOrders = (params) => data(api.get('/admin/orders', { params }));
export const setOrderStatus = (id, status) => data(api.patch(`/admin/orders/${id}/status`, { status }));
export const deleteOrder = (id) => api.delete(`/admin/orders/${id}`);
export const listReviews = () => data(api.get('/admin/testimonials'));
export const createReview = (body) => data(api.post('/admin/testimonials', body));
export const setReviewApproval = (id, approved) => data(api.patch(`/admin/testimonials/${id}/approval`, { approved }));
export const deleteReview = (id) => api.delete(`/admin/testimonials/${id}`);
export const uploadImage = (file) => {
  const form = new FormData();
  form.append('file', file);
  return data(api.post('/admin/uploads', form));
};
export const listBanners = () => data(api.get('/admin/banners'));
export const saveBanner = (id, body) => data(id ? api.put(`/admin/banners/${id}`, body) : api.post('/admin/banners', body));
export const deleteBanner = (id) => api.delete(`/admin/banners/${id}`);
export const listCoupons = () => data(api.get('/admin/coupons'));
export const saveCoupon = (id, body) => data(id ? api.put(`/admin/coupons/${id}`, body) : api.post('/admin/coupons', body));
export const deleteCoupon = (id) => api.delete(`/admin/coupons/${id}`);
export const setPaymentStatus = (id, status) => data(api.patch(`/admin/orders/${id}/payment`, { status }));
export const listDeliveryRules = () => data(api.get('/admin/delivery-rules'));
export const saveDeliveryRule = (id, body) => data(id ? api.put(`/admin/delivery-rules/${id}`, body) : api.post('/admin/delivery-rules', body));
export const deleteDeliveryRule = (id) => api.delete(`/admin/delivery-rules/${id}`);
export const getOrder = (id) => data(api.get(`/admin/orders/${id}`));

/** Downloads a CSV export (kind: orders or customers) that opens in Excel. */
export const downloadCsv = async (kind) => {
  const res = await api.get(`/admin/export/${kind}`, { responseType: 'blob' });
  const url = URL.createObjectURL(res.data);
  const a = document.createElement('a');
  a.href = url;
  a.download = `vaigai-${kind}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};