"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getProductById } from "../../lib/api/products";
import type { Product } from "../../types";

const ProductDetail = () => {
  const { id } = useParams();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (id) {
      getProductById(id as string).then((data) => {
        setProduct(data);
        setCurrentImage(0);
      });
    }
  }, [id]);

  const previousImage = () => {
    if (!product) return;

    setCurrentImage((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    if (!product) return;

    setCurrentImage((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  if (!product) {
    return <p>Cargando producto...</p>;
  }

  return (
    <div className="detail">
      <h1>{product.title}</h1>

      <div className="gallery">
        <button onClick={previousImage}>←</button>

        <img src={product.images[currentImage]}
          alt={`${product.title} ${currentImage + 1}`}
        />

        <button onClick={nextImage}>→</button>
      </div>

      <div className="infoBox">
        <h2>Información de compra</h2>

        <p><strong>Precio:</strong> {product.price.toFixed(2)}€</p>

        <p><strong>Stock:</strong>{" "}
          {product.stock <= 10
            ? `Quedan pocas unidades (${product.stock})`
            : `${product.stock} unidades disponibles`}
        </p>

        <p><strong>Categoría:</strong> {product.category}</p>

        <p><strong>Marca:</strong> {product.brand || "No disponible"}</p>

        <p><strong>Valoración:</strong> {product.rating} / 5</p>

        <p><strong>Peso:</strong>{" "}
          {product.weight ? `${product.weight} g` : "No disponible"}
        </p>
        
        <p><strong>Dimensiones:</strong>{" "}
          {product.dimensions
            ? `${product.dimensions.width} x ${product.dimensions.height} x ${product.dimensions.depth}`
            : "No disponibles"}
        </p>
      </div>

      <div className="infoBox">
        <h2>Descripción completa</h2>
        <p>{product.description}</p>
      </div>

      <button className="backButton" onClick={() => router.push("/")}>
        Volver al catálogo
      </button>
    </div>
  );
};

export default ProductDetail;