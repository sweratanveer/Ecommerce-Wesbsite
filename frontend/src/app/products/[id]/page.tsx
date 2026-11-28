"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

import { staticProducts } from "@/data/staticProducts";
import { Product, Review } from "@/types";

import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

import WhatsAppButton from "@/components/WhatsAppButton";
import AddToCartButton from "@/components/AddToCartButton";
import ImageBox from "@/components/ImageBox";

/* =========================================================
   FORMAT DESCRIPTION
========================================================= */

function DescriptionContent({
  description,
}: {
  description: string;
}) {
  const cleanDescription = (description || "")
    .replace(/\r\n/g, "\n")
    .trim();

  const blocks = cleanDescription
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        const lines = block
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean);

        /* SINGLE LINE */
        if (lines.length === 1) {
          const line = lines[0];

          /* Heading-like lines */
          if (
            line === "Fragrance Notes" ||
            line === "Fragrance Type" ||
            line === "Volume" ||
            line === "Concentration"
          ) {
            return (
              <h3
                key={index}
                className="
                  text-sm
                  sm:text-base
                  font-semibold
                  text-gold-500
                  mt-2
                "
              >
                {line}
              </h3>
            );
          }

          /* Bullet / emoji line */
          if (
            line.startsWith("✨") ||
            line.startsWith("•")
          ) {
            return (
              <div
                key={index}
                className="
                  flex
                  items-start
                  gap-2
                  text-charcoal-300
                  text-xs
                  sm:text-sm
                  leading-6
                "
              >
                <span className="text-gold-500 shrink-0">
                  •
                </span>

                <span>
                  {line
                    .replace(/^✨\s*/, "")
                    .replace(/^•\s*/, "")}
                </span>
              </div>
            );
          }

          /* Small headings */
          if (
            line.endsWith(":") &&
            !line.includes("•")
          ) {
            return (
              <h3
                key={index}
                className="
                  text-sm
                  sm:text-base
                  font-semibold
                  text-gold-500
                  mt-2
                "
              >
                {line}
              </h3>
            );
          }

          return (
            <p
              key={index}
              className="
                text-charcoal-300
                text-xs
                sm:text-sm
                leading-6
              "
            >
              {line}
            </p>
          );
        }

        /* MULTI-LINE BLOCK */
        const hasBulletContent = lines.some(
          (line) =>
            line.includes("•") ||
            line.startsWith("✨")
        );

        if (hasBulletContent) {
          return (
            <div
              key={index}
              className="space-y-2"
            >
              {lines.map((line, lineIndex) => {
                /* Bullet separator */
                if (line.includes("•")) {
                  const parts = line
                    .split("•")
                    .map((item) => item.trim())
                    .filter(Boolean);

                  const colonIndex =
                    parts[0]?.indexOf(":") ?? -1;

                  /* Fragrance notes */
                  if (
                    colonIndex > 0 &&
                    parts[0]
                      .toLowerCase()
                      .includes("notes")
                  ) {
                    const heading =
                      parts[0]
                        .substring(
                          0,
                          colonIndex + 1
                        )
                        .trim();

                    const firstValue =
                      parts[0]
                        .substring(
                          colonIndex + 1
                        )
                        .trim();

                    const noteItems = firstValue
                      ? [
                          firstValue,
                          ...parts.slice(1),
                        ]
                      : parts.slice(1);

                    return (
                      <div
                        key={lineIndex}
                        className="space-y-2"
                      >
                        <p
                          className="
                            text-xs
                            sm:text-sm
                            font-semibold
                            text-charcoal-100
                          "
                        >
                          {heading}
                        </p>

                        <ul className="space-y-1.5 ml-1">
                          {noteItems.map(
                            (
                              item,
                              itemIndex
                            ) => (
                              <li
                                key={itemIndex}
                                className="
                                  flex
                                  items-start
                                  gap-2
                                  text-xs
                                  sm:text-sm
                                  text-charcoal-300
                                  leading-6
                                "
                              >
                                <span
                                  className="
                                    text-gold-500
                                    mt-1
                                    shrink-0
                                  "
                                >
                                  •
                                </span>

                                <span>
                                  {item}
                                </span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    );
                  }

                  /* Normal bullets */
                  return (
                    <ul
                      key={lineIndex}
                      className="
                        space-y-1.5
                        ml-1
                      "
                    >
                      {parts.map(
                        (
                          item,
                          itemIndex
                        ) => (
                          <li
                            key={itemIndex}
                            className="
                              flex
                              items-start
                              gap-2
                              text-xs
                              sm:text-sm
                              text-charcoal-300
                              leading-6
                            "
                          >
                            <span
                              className="
                                text-gold-500
                                mt-1
                                shrink-0
                              "
                            >
                              •
                            </span>

                            <span>
                              {item}
                            </span>
                          </li>
                        )
                      )}
                    </ul>
                  );
                }

                /* Emoji bullet */
                if (line.startsWith("✨")) {
                  return (
                    <div
                      key={lineIndex}
                      className="
                        flex
                        items-start
                        gap-2
                        text-xs
                        sm:text-sm
                        text-charcoal-300
                        leading-6
                      "
                    >
                      <span className="text-gold-500">
                        •
                      </span>

                      <span>
                        {line.replace(
                          /^✨\s*/,
                          ""
                        )}
                      </span>
                    </div>
                  );
                }

                /* Normal text */
                return (
                  <p
                    key={lineIndex}
                    className="
                      text-charcoal-300
                      text-xs
                      sm:text-sm
                      leading-6
                    "
                  >
                    {line}
                  </p>
                );
              })}
            </div>
          );
        }

        /* Normal paragraph */
        return (
          <p
            key={index}
            className="
              text-charcoal-300
              text-xs
              sm:text-sm
              leading-6
            "
          >
            {lines.join(" ")}
          </p>
        );
      })}
    </div>
  );
}

/* =========================================================
   PRODUCT DETAIL PAGE
========================================================= */

export default function ProductDetailPage() {
  const params = useParams();

  const id = Array.isArray(params.id)
    ? params.id[0]
    : params.id;

  const { addToCart } = useCart();
  const { user } = useAuth();

  /* ========================================================
     FIND PRODUCT FROM STATIC DATA
  ======================================================== */

  const product: Product | null =
    staticProducts.find(
      (item) => String(item.id) === String(id)
    ) || null;

  /* ========================================================
     STATE
  ======================================================== */

  const [activeImage, setActiveImage] =
    useState(0);

  const [quantity, setQuantity] =
    useState(1);

  const [rating, setRating] =
    useState(5);

  const [comment, setComment] =
    useState("");

  const [reviews, setReviews] =
    useState<Review[]>(
      product?.reviews || []
    );

  /* ========================================================
     PRODUCT NOT FOUND
  ======================================================== */

  if (!product) {
    return (
      <div
        className="
          min-h-[60vh]
          flex
          flex-col
          items-center
          justify-center
          p-10
          text-center
        "
      >
        <h1
          className="
            text-2xl
            font-serif
            text-charcoal-50
            mb-3
          "
        >
          Product Not Found
        </h1>

        <p className="text-charcoal-400 text-sm">
          The product you are looking for does not exist.
        </p>
      </div>
    );
  }

  /* ========================================================
     PRICE
  ======================================================== */

  const price = Number(
    product.price
  ).toLocaleString("en-PK");

  const discountPrice =
    product.discountPrice
      ? Number(
          product.discountPrice
        ).toLocaleString("en-PK")
      : null;

  /* ========================================================
     SUBMIT REVIEW
  ======================================================== */

  const submitReview = () => {
    if (!comment.trim()) {
      alert("Please write a review first.");
      return;
    }

    const newReview: Review = {
      id: `review-${Date.now()}`,
      rating,
      comment: comment.trim(),
      user: {
        name: user?.name || "Customer",
      },
      createdAt: new Date().toISOString(),
    };

    setReviews((previous) => [
      newReview,
      ...previous,
    ]);

    setComment("");
    setRating(5);
  };

  /* ========================================================
     MAIN RETURN
  ======================================================== */

  return (
    <div
      className="
        max-w-7xl
        mx-auto
        px-4
        sm:px-6
        py-8
        sm:py-10
      "
    >
      {/* ==================================================
          TOP PRODUCT SECTION
      =================================================== */}

      <div
        className="
          grid
          md:grid-cols-2
          gap-8
          lg:gap-12
        "
      >

        {/* =================================================
            PRODUCT IMAGES
        ================================================== */}

        <div>
          <ImageBox
            src={
              product.images?.[activeImage]?.url
            }
            alt={product.name}
          />

          {/* THUMBNAILS */}

          {product.images &&
            product.images.length > 1 && (
              <div
                className="
                  flex
                  gap-2
                  mt-3
                  overflow-x-auto
                "
              >
                {product.images.map(
                  (img, index) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() =>
                        setActiveImage(index)
                      }
                      className={`
                        w-16
                        h-16
                        shrink-0
                        rounded
                        border
                        overflow-hidden
                        ${
                          activeImage === index
                            ? "border-gold-500"
                            : "border-charcoal-600"
                        }
                      `}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.url}
                        alt={product.name}
                        className="
                          w-full
                          h-full
                          object-cover
                        "
                      />
                    </button>
                  )
                )}
              </div>
            )}
        </div>

        {/* =================================================
            PRODUCT INFORMATION
        ================================================== */}

        <div>

          {/* CATEGORY */}

          {product.category?.name && (
            <p
              className="
                text-gold-500
                text-[10px]
                sm:text-xs
                tracking-[0.25em]
                uppercase
                mb-3
              "
            >
              {product.category.name}
            </p>
          )}

          {/* PRODUCT NAME */}

          <h1
            className="
              text-2xl
              sm:text-3xl
              md:text-4xl
              font-serif
              text-charcoal-50
              mb-4
            "
          >
            {product.name}
          </h1>

          {/* DESCRIPTION */}

          <div
            className="
              border-y
              border-charcoal-700
              py-5
              mb-6
            "
          >
            <h2
              className="
                text-lg
                sm:text-xl
                font-serif
                text-charcoal-50
                mb-4
              "
            >
              Product Details
            </h2>

            <DescriptionContent
              description={
                product.description
              }
            />
          </div>

          {/* PRICE */}

          <div className="mb-5">
            {discountPrice ? (
              <div
                className="
                  flex
                  items-center
                  gap-3
                "
              >
                <span
                  className="
                    text-2xl
                    sm:text-3xl
                    text-gold-500
                    font-semibold
                  "
                >
                  ₨{discountPrice}
                </span>

                <span
                  className="
                    text-sm
                    text-charcoal-500
                    line-through
                  "
                >
                  ₨{price}
                </span>
              </div>
            ) : (
              <span
                className="
                  text-2xl
                  sm:text-3xl
                  text-gold-500
                  font-semibold
                "
              >
                ₨{price}
              </span>
            )}
          </div>

          {/* STOCK */}

          <p
            className="
              text-xs
              text-charcoal-400
              mb-4
            "
          >
            {product.stock > 0
              ? `${product.stock} items available`
              : "Out of stock"}
          </p>

          {/* QUANTITY + CART */}

          <div
            className="
              flex
              items-center
              gap-3
              mb-5
            "
          >
            <input
              type="number"
              min={1}
              max={product.stock}
              value={quantity}
              onChange={(e) => {
                const value = Number(
                  e.target.value
                );

                setQuantity(
                  Math.min(
                    product.stock || 1,
                    Math.max(1, value)
                  )
                );
              }}
              className="
                bg-charcoal-800
                border
                border-charcoal-600
                rounded
                px-3
                py-2
                w-20
                text-charcoal-100
                text-sm
              "
            />

            <div className="flex-1">
              <AddToCartButton
                onAdd={() =>
                  addToCart(
                    product.id,
                    quantity
                  )
                }
              />
            </div>
          </div>

          {/* WHATSAPP */}

          <WhatsAppButton
            productName={product.name}
          />

          {/* =================================================
              REVIEWS
          ================================================== */}

          <div className="mt-10">

            <h2
              className="
                text-xl
                sm:text-2xl
                font-serif
                text-charcoal-50
                mb-4
              "
            >
              Reviews ({reviews.length})
            </h2>

            {/* EXISTING REVIEWS */}

            {reviews.length > 0 ? (
              reviews.map((review) => (
                <div
                  key={review.id}
                  className="
                    border-b
                    border-charcoal-700
                    py-3
                  "
                >
                  <p
                    className="
                      font-medium
                      text-charcoal-100
                      text-sm
                    "
                  >
                    {review.user?.name ||
                      "Customer"}

                    {" — "}

                    <span className="text-gold-500">
                      {review.rating}★
                    </span>
                  </p>

                  <p
                    className="
                      text-charcoal-400
                      text-xs
                      sm:text-sm
                      mt-1
                    "
                  >
                    {review.comment}
                  </p>
                </div>
              ))
            ) : (
              <p
                className="
                  text-charcoal-500
                  text-sm
                "
              >
                No reviews yet.
              </p>
            )}

            {/* ADD REVIEW */}

            {user && (
              <div
                className="
                  mt-4
                  space-y-2
                "
              >
                <select
                  value={rating}
                  onChange={(e) =>
                    setRating(
                      Number(
                        e.target.value
                      )
                    )
                  }
                  className="
                    bg-charcoal-800
                    border
                    border-charcoal-600
                    rounded
                    px-3
                    py-2
                    text-charcoal-100
                    text-sm
                  "
                >
                  {[5, 4, 3, 2, 1].map(
                    (number) => (
                      <option
                        key={number}
                        value={number}
                      >
                        {number} Star
                      </option>
                    )
                  )}
                </select>

                <textarea
                  value={comment}
                  onChange={(e) =>
                    setComment(
                      e.target.value
                    )
                  }
                  placeholder="Write a review..."
                  rows={4}
                  className="
                    bg-charcoal-800
                    border
                    border-charcoal-600
                    rounded
                    px-3
                    py-2
                    w-full
                    text-charcoal-100
                    text-sm
                    resize-none
                    focus:outline-none
                    focus:border-gold-500
                  "
                />

                <button
                  type="button"
                  onClick={submitReview}
                  className="btn-gold"
                >
                  Submit Review
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}