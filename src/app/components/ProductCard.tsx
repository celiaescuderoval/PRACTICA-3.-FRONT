"use client";

import { useRouter } from "next/navigation";
import type { Product } from "../types";
import CardWrapper from "./CardWrapper";

type Props = {
  product: Product;
};

const ProductCard = ({ product }: Props) => {
  const router = useRouter();

  return (
    <CardWrapper>
      <img className="productImage"
        src={product.thumbnail}
        alt={product.title}
      />

      <h3>{product.title}</h3>
      <p className="badge">{product.category}</p>
      <p className="price">{product.price.toFixed(2)}€</p>

      <button onClick={() => {
          router.push(`/product/${product.id}`);
        }}
      >
        Ver detalles
      </button>
    </CardWrapper>
  );
};

export default ProductCard;