import { getCategories } from '@/lib/categories';
import { FooterContent } from './FooterContent';

export default async function Footer() {
  const categories = await getCategories();
  return <FooterContent categories={categories} />;
}
