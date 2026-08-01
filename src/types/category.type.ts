import Product from "./product.type";

export default interface Category {
  id: string;
  name: string
  displayName: string;
  imageUrl: string;
  products: Product[]
}