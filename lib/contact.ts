/** Shared by the contact form and its API route. */
export const PRODUCT_ORDER = "Commande d'un produit";

export const PROJECT_TYPES = [
  'Faire-part de mariage',
  'Faire-part de naissance',
  "Cartons d'invitation",
  'Cartes de visite',
  'Livrets de messe',
  'Menus & cartons de table',
  'Cartes de correspondance',
  'Souvenirs de communion',
  PRODUCT_ORDER,
  'Autre',
] as const;

/** Link from a product page: the form opens with the product filled in. */
export const orderLink = (productName: string) =>
  `/contact?produit=${encodeURIComponent(productName)}#formulaire`;
