"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Product } from "@/types";
import ImageBox from "./ImageBox";
import { useCart } from "@/context/CartContext";
import api from "@/lib/api";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const { addToCart } = useCart();

  const image =
    product.images?.find((item) => item.isPrimary) ||
    product.images?.[0];

  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState<"idle" | "added">("idle");

  const [wishlisted, setWishlisted] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  // Check wishlist status
  useEffect(() => {
    const checkWishlist = async () => {
      try {
        const response = await api.get("/wishlist");

        const items = Array.isArray(response.data?.items)
          ? response.data.items
          : [];

        const exists = items.some(
          (item: { productId: string }) =>
            item.productId === product.id
        );

        setWishlisted(exists);
      } catch {
        setWishlisted(false);
      }
    };

    checkWishlist();
  }, [product.id]);

  // Add to cart
  const handleAdd = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      await addToCart(product.id, quantity);

      setStatus("added");

      setTimeout(() => {
        setStatus("idle");
      }, 1200);
    } catch (error) {
      console.error("Add to cart error:", error);
    }
  };

  // Wishlist
  const handleWishlist = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (wishlistLoading) return;

    try {
      setWishlistLoading(true);

      if (wishlisted) {
        const response = await api.get("/wishlist");

        const items = Array.isArray(response.data?.items)
          ? response.data.items
          : [];

        const item = items.find(
          (wishlistItem: {
            id?: string;
            productId: string;
          }) =>
            wishlistItem.productId === product.id
        );

        if (item?.id) {
          await api.delete(
            `/wishlist/items/${item.id}`
          );

          setWishlisted(false);
        }
      } else {
        await api.post("/wishlist/items", {
          productId: product.id,
        });

        setWishlisted(true);
      }
    } catch (error) {
      console.error("Wishlist error:", error);

      alert("Please login to use your wishlist.");
    } finally {
      setWishlistLoading(false);
    }
  };

  return (
    <div className="fade-up group">

      {/* PRODUCT IMAGE */}
      <div className="product-image-animated rounded-lg relative">

        <Link href={`/products/${product.id}`}>
          <ImageBox
            src={image?.url}
            alt={product.name}
            className="group-hover:border-gold-500"
          />
        </Link>

        {/* WISHLIST BUTTON */}
        <button
          type="button"
          onClick={handleWishlist}
          disabled={wishlistLoading}
          aria-label={
            wishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          className="
            absolute
            top-3
            right-3
            z-10
            w-9
            h-9
            rounded-full
            bg-black/75
            border
            border-charcoal-600
            backdrop-blur-sm
            flex
            items-center
            justify-center
            transition-all
            duration-200
            hover:scale-110
            hover:border-gold-500
            disabled:opacity-50
          "
        >
          <span
            className={`
              text-lg
              leading-none
              ${
                wishlisted
                  ? "text-gold-500"
                  : "text-white"
              }
            `}
          >
            {wishlisted ? "♥" : "♡"}
          </span>
        </button>
      </div>

      {/* PRODUCT INFORMATION */}
      <div className="pt-3">

        {/* PRODUCT NAME */}
        <Link href={`/products/${product.id}`}>
          <h3
            className="
              font-medium
              text-xs
              sm:text-sm
              text-charcoal-100
              truncate
              hover:text-gold-500
              transition
            "
          >
            {product.name}
          </h3>
        </Link>

        {/* PRICE */}
        <div
          className="
            flex
            items-center
            gap-2
            mt-1
            mb-2
          "
        >
          {product.discountPrice ? (
            <>
              <span
                className="
                  text-gold-500
                  font-semibold
                  text-sm
                  sm:text-base
                "
              >
                ₨
                {Number(
                  product.discountPrice
                ).toLocaleString("en-PK")}
              </span>

              <span
                className="
                  text-charcoal-400
                  line-through
                  text-xs
                "
              >
                ₨
                {Number(
                  product.price
                ).toLocaleString("en-PK")}
              </span>
            </>
          ) : (
            <span
              className="
                text-gold-500
                font-semibold
                text-sm
                sm:text-base
              "
            >
              ₨
              {Number(
                product.price
              ).toLocaleString("en-PK")}
            </span>
          )}
        </div>

        {/* CART CONTROLS */}
        <div className="flex items-center gap-2">

          {/* QUANTITY */}
          <div
            className="
              flex
              items-center
              border
              border-charcoal-600
              rounded-full
              overflow-hidden
            "
          >
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();

                setQuantity((q) =>
                  Math.max(1, q - 1)
                );
              }}
              className="
                w-7
                h-7
                text-gold-500
                hover:bg-charcoal-700
                transition
                text-sm
              "
            >
              −
            </button>

            <span
              className="
                w-6
                text-center
                text-xs
                text-charcoal-100
              "
            >
              {quantity}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();

                setQuantity((q) => q + 1);
              }}
              className="
                w-7
                h-7
                text-gold-500
                hover:bg-charcoal-700
                transition
                text-sm
              "
            >
              +
            </button>
          </div>

          {/* ADD TO CART */}
          <button
            type="button"
            onClick={handleAdd}
            className="
              flex-1
              text-xs
              bg-gold-500
              text-black
              font-medium
              py-1.5
              rounded-full
              hover:bg-gold-400
              transition
            "
          >
            {status === "added"
              ? "✓ Added"
              : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}