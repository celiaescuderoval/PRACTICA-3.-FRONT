"use client";

import { useEffect, useMemo, useState } from "react";
import SearchBar from "./components/SearchBar";
import ProductGrid from "./components/ProductGrid";
import SectionContainer from "./components/SectionContainer";
import { getProducts } from "./lib/api/products";
import type { Product } from "./types";

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data);
    });
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const text = searchQuery.toLowerCase();

      return (
        product.title.toLowerCase().includes(text) ||
        product.category.toLowerCase().includes(text)
      );
    });
  }, [products, searchQuery]);

  return (
    <main className="mainPage">
      <h1 className="mainTitle">CATÁLOGO DE PRODUCTOS</h1>

      <SectionContainer>
        <SearchBar setSearchQuery={setSearchQuery} />

        <p className="resultsText">
          Se han encontrado {filteredProducts.length} productos.
        </p>
      </SectionContainer>

      <ProductGrid products={filteredProducts} />
    </main>
  );
};

export default Home;