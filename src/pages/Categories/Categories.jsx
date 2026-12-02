import CategorySection from '@/features/categories/CategorySection';
import Breadcrumb from '@/components/common/Breadcrumb';

export default function Categories() {
  return <div className="container-x pt-8"><Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Categories' }]} /><CategorySection headingAs="h1" /></div>;
}