"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { staticProducts } from "@/data/staticProducts";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";

function ProductsContent() {
  const searchParams = useSearchParams();

  const type = searchParams.get("type");

  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");

  const products = useMemo(() => {
    let result = [...staticProducts];

    // Category filter
    if (type === "PERFUME") {
      result = result.filter(
        (product) => product.categoryId === "perfumes"
      );
    }

    if (type === "FASHION") {
      result = result.filter(
        (product) => product.categoryId === "fashion"
      );
    }

    // Search
    if (search.trim()) {
      const searchText = search.toLowerCase().trim();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(searchText) ||
          product.description.toLowerCase().includes(searchText)
      );
    }

    // Sort
    if (sort === "price_asc") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "price_desc") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [type, sort, search]);

  const pageTitle =
    type === "PERFUME"
      ? "Perfumes"
      : type === "FASHION"
      ? "Men's Suit Unstitched"
      : "All Products";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">

        <div>
          <h1 className="text-xl sm:text-2xl font-serif text-charcoal-50">
            {pageTitle}
          </h1>

          <p className="text-xs text-charcoal-400 mt-1">
            {products.length}{" "}
            {products.length === 1 ? "product" : "products"}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              bg-charcoal-800
              border
              border-charcoal-600
              rounded-full
              px-4
              py-2
              text-sm
              text-charcoal-100
              focus:border-gold-500
              outline-none
            "
          />

          {/* SORT */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="
              bg-charcoal-800
              border
              border-charcoal-600
              rounded-full
              px-4
              py-2
              text-sm
              text-charcoal-100
              focus:border-gold-500
              outline-none
            "
          >
            <option value="">Newest</option>

            <option value="price_asc">
              Price: Low to High
            </option>

            <option value="price_desc">
              Price: High to Low
            </option>
          </select>

        </div>
      </div>

      {/* PRODUCTS */}
      {products.length > 0 ? (
        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-3
            lg:grid-cols-4
            gap-4
            sm:gap-6
          "
        >
          {products.map((product, index) => (
            <Reveal
              key={product.id}
              delay={(index % 4) * 0.05}
            >
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="text-center text-charcoal-400 mt-10 text-sm">
          No products found.
        </p>
      )}

    </div>
  );
}

function ProductsLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <p className="text-center text-charcoal-400">
        Loading products...
      </p>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsLoading />}>
      <ProductsContent />
    </Suspense>
  );
}