import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/* =========================================================
   PERFUME IMAGES
   Add / remove your perfume images here
========================================================= */

const perfumeImages = [
  '/products/1.jpeg',
  '/products/2.jpeg',
  '/products/3.jpeg',
  '/products/4.jpeg',
  '/products/5.jpeg',
  '/products/6.jpeg',
  '/products/7.jpeg',
  '/products/8.jpeg',
];

/* =========================================================
   MEN'S UNSTITCHED SUIT IMAGES
   Add / remove your suit images here
========================================================= */

const fashionImages = [
  '/products/suit-1.jpeg',
  '/products/suit-2.jpeg',
  '/products/suit-3.jpeg',
  '/products/suit-4.jpeg',
  '/products/suit-5.jpeg',
  '/products/suit-6.jpeg',
];

/* =========================================================
   PERFUME NAMES
========================================================= */

const perfumeNames = [
  'Floria Bloom',
  'Everia',
  'Arabian Empire',
  'Ambroxan',
  'Oakmos',
  'Temptia',
  'Vespera',
  'Cryssence',
];

/* =========================================================
   MEN'S UNSTITCHED SUIT NAMES
========================================================= */

const fashionNames = [
  'Deep Burgundy Unstitched Suit',
  'Pure White Unstitched Suit',
  'Charcoal Grey Unstitched Suit',
  'Mocha Mehroon Unstitched Suit',
  'Champagne Beige Unstitched Suit',
  'Jet Black Unstitched Suit',
];

/* =========================================================
   PERFUME PRICES — PKR
========================================================= */

const perfumePrices = [
  2000, // Floria Bloom
  1700, // Everia
  2400, // Arabian Empire
  2200, // Ambroxan
  1600, // Oakmos
  1600, // Temptia
  1800, // Vespera
  3200, // Cryssence
];

/* =========================================================
   MEN'S SUIT PRICES — PKR

   Every suit = PKR 4,500
========================================================= */

const fashionPrices = [
  4500,
  4500,
  4500,
  4500,
  4500,
  4500,
];

/* =========================================================
   PERFUME DESCRIPTIONS
========================================================= */

const perfumeDescriptions = [
  `
Fresh. Floral. Elegant. Unisex.

FLORIA BLOOM is a beautifully balanced fragrance that opens with a bright and refreshing blend of Citrus, Mandarin Orange and Peony, creating a fresh and vibrant first impression.

The heart unfolds with the delicate floral character of Rose and Osmanthus, adding elegance, softness and a subtle fruity-floral touch. As the fragrance settles, Sandalwood, Pink Pepper and Patchouli create a warm, smooth and sophisticated base.

Fragrance Notes

Top Notes: Citrus • Mandarin Orange • Peony
Heart Notes: Rose • Osmanthus
Base Notes: Sandalwood • Pink Pepper • Patchouli

Fragrance Type: Unisex
Volume: 50 ML
Longevity: Up to 12–18 Hours*

A refined floral fragrance with fresh citrus notes, elegant florals and a warm woody finish — designed to be effortlessly enjoyed by both men and women.

Longevity may vary depending on skin type, weather conditions and application.
  `,

  `
Timeless. Elegant. Feminine.

EVERIA is a sophisticated and graceful fragrance inspired by a timeless character. It opens with a fresh and delicate blend of Freesia, Mandarin and Sage, creating a bright and refreshing first impression.

The heart reveals a beautiful floral bouquet of Muguet, White Lily, Marigold and Narcissus, adding softness, femininity and elegance. As the fragrance settles, Patchouli, Sandalwood and Amber create a warm, smooth and captivating finish.

Fragrance Notes

Top Notes: Freesia • Mandarin • Sage
Heart Notes: Muguet • White Lily • Marigold • Narcissus
Base Notes: Patchouli • Sandalwood • Amber

Volume: 50 ML
Longevity: Up to 12–18 Hours*

A refined everyday signature for those who love a fresh floral opening with a warm, elegant woody finish.

Longevity may vary depending on skin type, weather conditions and application.
  `,

  `
ARABIAN EMPIRE

Experience the richness of the Arabian Empire — a luxurious fragrance inspired by the timeless elegance of Middle Eastern perfumery.

Crafted with the deep, warm character of Oud and the smooth, creamy richness of Sandalwood, this sophisticated blend creates an intense and captivating aroma. Its woody, warm and elegant profile makes it perfect for those who prefer a bold yet refined fragrance.

Fragrance Notes: Oud • Sandalwood • Warm Woody Accords

Concentration: Premium Long-Lasting Fragrance
Volume: 50 ML
Longevity: Up to 12–18 Hours*

A distinctive fragrance designed to leave a memorable impression from day to night.

Longevity may vary depending on skin type, weather conditions and application.
  `,

  `
Fresh. Spicy. Woody. Powerful.

AMBROXAN opens with a vibrant blend of Citrus, Orange, Lavender, Cardamom and Myrtle, creating a fresh, aromatic and energetic first impression.

The heart develops into a sophisticated combination of Pepper, Patchouli, Lily-of-the-Valley and Cinnamon Leaf, adding warmth, spice and depth to the fragrance.

As it settles, a rich and long-lasting base of Ambroxan, Woody Accords, Amber, Cedar, Oakmoss and Vetiver creates a smooth, masculine and captivating finish.

Fragrance Notes

Top Notes: Citrus • Orange • Lavender • Cardamom • Myrtle
Heart Notes: Pepper • Patchouli • Lily-of-the-Valley • Cinnamon Leaf
Base Notes: Ambroxan • Woody Accords • Amber • Cedar • Oakmoss • Vetiver

Volume: 50 ML
Longevity: Up to 12–18 Hours*

A versatile fragrance with a fresh citrus opening, warm spicy heart and deep woody-ambery dry down — crafted for a confident and memorable presence.

Longevity may vary depending on skin type, weather conditions and application.
  `,

  `
Green. Aquatic. Fresh. Refreshing.

OAKMOS opens with a crisp and refreshing blend of Aqua, Bergamot, Green Notes and Fresh Citrus, creating a clean, airy and invigorating first impression.

The heart develops into a fresh green combination of Cut Grass, Mint, Rosemary and Marine Accords, giving the fragrance a natural, grassy and aquatic character.

As it settles, Oakmoss, Vetiver, Cedarwood and White Musk create a smooth, earthy-woody base with a clean and refreshing finish.

Fragrance Notes

Top Notes: Aqua • Bergamot • Green Notes • Fresh Citrus
Heart Notes: Cut Grass • Mint • Rosemary • Marine Accords
Base Notes: Oakmoss • Vetiver • Cedarwood • White Musk

Volume: 50 ML
Longevity: Up to 12–18 Hours*

A crisp green-aquatic fragrance with fresh grassy notes and a smooth mossy-woody dry down — perfect for a clean, refreshing and energetic feel.

Longevity may vary depending on skin type, weather conditions and application.
  `,

  `
Fresh. Feminine. Captivating.

TEMPTIA is a vibrant and elegant fragrance. It opens with a refreshing burst of Yuzu, Iced Accord and Pomegranate, creating a juicy, sparkling and irresistible first impression.

At its heart, a delicate floral bouquet of Peony, Magnolia and Lotus Flower adds a soft, feminine and sophisticated touch. The fragrance settles into a warm and sensual base of Acajou (Mahogany), Vegetal Amber and Musk, leaving behind a smooth and captivating trail.

Fragrance Notes

Top Notes: Yuzu • Iced Accord • Pomegranate
Heart Notes: Peony • Magnolia • Lotus Flower
Base Notes: Acajou (Mahogany) • Vegetal Amber • Musk

Volume: 50 ML
Longevity: Up to 12–18 Hours*

A fresh, fruity-floral fragrance with a soft musky finish — perfect for those who love an elegant, feminine and memorable scent.

Longevity may vary depending on skin type, weather conditions and application.
  `,

  `
Warm. Creamy. Sweet. Unisex.

VESPERA is a rich and inviting fragrance built around the smooth, creamy character of Vanilla, complemented by elegant florals and warm sweet accords.

It opens with a luminous blend of Orange Blossom and Jasmine, creating a soft and captivating first impression. The heart brings together Honey and Incense, adding warmth, depth and a subtle smoky sweetness.

As the fragrance settles, Madagascar Vanilla, Oakmoss and Amber create a creamy, warm and sophisticated dry down that lingers beautifully on the skin.

Fragrance Notes

Top Notes: Orange Blossom • Jasmine
Heart Notes: Honey • Incense
Base Notes: Madagascar Vanilla • Oakmoss • Amber

Fragrance Type: Unisex
Volume: 50 ML
Longevity: Up to 12–18 Hours*

A warm and sensual vanilla-amber fragrance with floral brightness, honeyed sweetness and a smooth, creamy finish — designed for both men and women.

Longevity may vary depending on skin type, weather conditions and application.
  `,

  `
Fresh. Aquatic. Rosy. Elegant.

CRYSENCE is a refreshing and elegant fragrance that blends a clean aquatic freshness with the delicate and captivating character of Rose.

It opens with a crisp, airy freshness that creates a refreshing first impression. The heart reveals a soft and beautiful Rose accord, adding a smooth, romantic and sophisticated touch. As the fragrance settles, subtle woody and musky nuances provide depth and a clean, long-lasting finish.

Fragrance Notes

Top Notes: Aqua Fresh • Fresh Citrus • Clean Accords
Heart Notes: Rose • Fresh Floral Accords
Base Notes: Soft Woods • Musk • Clean Amber

Volume: 100 ML
Longevity: Up to 12–18 Hours*

A beautifully balanced aquatic-rose fragrance with a fresh, clean and elegant character — perfect for everyday wear and those who love a refreshing floral scent.

Longevity may vary depending on skin type, weather conditions and application.
  `,
];

/* =========================================================
   MEN'S SUIT DESCRIPTION
========================================================= */

const fashionDescription = `
Washan Wear Mens Suits — By Grace Fabric

Elevate your style with Washan Wear Mens Suits, crafted from premium Grace Fabric for a refined blend of comfort, elegance, and sophistication.

The smooth texture, graceful fall, and quality finish make it an ideal choice for both formal and semi-formal occasions.

✨ Premium Grace Fabric
✨ Elegant & Comfortable Fit
✨ Sophisticated Texture & Finish
✨ Perfect for Formal & Festive Wear
✨ Timeless Style for the Modern Man

Washan Wear — Dress with Grace, Stand with Confidence.
`;

/* =========================================================
   SLUG
========================================================= */

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/* =========================================================
   MAIN
========================================================= */

async function main() {
  console.log('🌱 Starting seed...');

  /* =======================================================
     CHECK IMAGE / NAME / PRICE / DESCRIPTION COUNTS
  ======================================================= */

  if (
    perfumeImages.length !== perfumeNames.length ||
    perfumeNames.length !== perfumePrices.length ||
    perfumeNames.length !== perfumeDescriptions.length
  ) {
    throw new Error(
      '❌ Perfume images, names, prices and descriptions must have the same number of items.'
    );
  }

  if (
    fashionImages.length !== fashionNames.length ||
    fashionNames.length !== fashionPrices.length
  ) {
    throw new Error(
      "❌ Men's suit images, names and prices must have the same number of items."
    );
  }

  /* =======================================================
     PERFUME CATEGORY
  ======================================================= */

  const perfumeCategory = await prisma.category.upsert({
    where: {
      slug: 'perfumes',
    },

    update: {
      name: 'Perfumes',
      type: 'PERFUME',
    },

    create: {
      name: 'Perfumes',
      slug: 'perfumes',
      type: 'PERFUME',
    },
  });

  /* =======================================================
     MEN'S SUIT CATEGORY
  ======================================================= */

  const fashionCategory = await prisma.category.upsert({
    where: {
      slug: 'fashion',
    },

    update: {
      name: "Men's Suit Unstitched",
      type: 'FASHION',
    },

    create: {
      name: "Men's Suit Unstitched",
      slug: 'fashion',
      type: 'FASHION',
    },
  });

  /* =======================================================
     CURRENT PRODUCT SLUGS
  ======================================================= */

  const perfumeSlugs = perfumeNames.map((name) =>
    slugify(name)
  );

  const fashionSlugs = fashionNames.map((name) =>
    slugify(name)
  );

  /* =======================================================
     FIND OLD PERFUME PRODUCTS
  ======================================================= */

  const oldPerfumes = await prisma.product.findMany({
    where: {
      categoryId: perfumeCategory.id,

      slug: {
        notIn: perfumeSlugs,
      },
    },

    select: {
      id: true,
    },
  });

  /* =======================================================
     FIND OLD FASHION PRODUCTS
  ======================================================= */

  const oldFashionProducts = await prisma.product.findMany({
    where: {
      categoryId: fashionCategory.id,

      slug: {
        notIn: fashionSlugs,
      },
    },

    select: {
      id: true,
    },
  });

  /* =======================================================
     COMBINE OLD PRODUCT IDS
  ======================================================= */

  const oldProductIds = [
    ...oldPerfumes.map((product) => product.id),
    ...oldFashionProducts.map((product) => product.id),
  ];

  /* =======================================================
     DELETE OLD PRODUCT DATA
  ======================================================= */

  if (oldProductIds.length > 0) {
    console.log(
      `🧹 Removing ${oldProductIds.length} old products...`
    );

    await prisma.productImage.deleteMany({
      where: {
        productId: {
          in: oldProductIds,
        },
      },
    });

    await prisma.productVariant.deleteMany({
      where: {
        productId: {
          in: oldProductIds,
        },
      },
    });

    await prisma.review.deleteMany({
      where: {
        productId: {
          in: oldProductIds,
        },
      },
    });

    await prisma.cartItem.deleteMany({
      where: {
        productId: {
          in: oldProductIds,
        },
      },
    });

    await prisma.wishlistItem.deleteMany({
      where: {
        productId: {
          in: oldProductIds,
        },
      },
    });

    await prisma.orderItem.deleteMany({
      where: {
        productId: {
          in: oldProductIds,
        },
      },
    });

    await prisma.product.deleteMany({
      where: {
        id: {
          in: oldProductIds,
        },
      },
    });

    console.log('✅ Old products removed.');
  }

  /* =======================================================
     CREATE / UPDATE PERFUMES
     
     First 4 perfumes are featured.
  ======================================================= */

  for (
    let i = 0;
    i < perfumeNames.length;
    i++
  ) {
    const name = perfumeNames[i];
    const image = perfumeImages[i];
    const price = perfumePrices[i];
    const description =
      perfumeDescriptions[i];

    const slug = slugify(name);

    await prisma.product.upsert({
      where: {
        slug,
      },

      update: {
        name,

        description,

        price,

        stock: 50,

        // First 4 perfumes are featured
        isFeatured: i < 4,

        gender: 'UNISEX',

        categoryId:
          perfumeCategory.id,

        images: {
          deleteMany: {},

          create: [
            {
              url: image,
              isPrimary: true,
            },
          ],
        },
      },

      create: {
        name,

        slug,

        description,

        price,

        stock: 50,

        // First 4 perfumes are featured
        isFeatured: i < 4,

        gender: 'UNISEX',

        categoryId:
          perfumeCategory.id,

        images: {
          create: [
            {
              url: image,
              isPrimary: true,
            },
          ],
        },
      },
    });
  }

  /* =======================================================
     CREATE / UPDATE MEN'S UNSTITCHED SUITS
     
     First 4 suits are featured.
     Every suit = PKR 4,500.
  ======================================================= */

  for (
    let i = 0;
    i < fashionNames.length;
    i++
  ) {
    const name = fashionNames[i];
    const image = fashionImages[i];
    const price = fashionPrices[i];
    const slug = slugify(name);

    await prisma.product.upsert({
      where: {
        slug,
      },

      update: {
        name,

        description:
          fashionDescription,

        price,

        stock: 30,

        // First 4 suits are featured
        isFeatured: i < 4,

        gender: 'MEN',

        categoryId:
          fashionCategory.id,

        images: {
          deleteMany: {},

          create: [
            {
              url: image,
              isPrimary: true,
            },
          ],
        },
      },

      create: {
        name,

        slug,

        description:
          fashionDescription,

        price,

        stock: 30,

        // First 4 suits are featured
        isFeatured: i < 4,

        gender: 'MEN',

        categoryId:
          fashionCategory.id,

        images: {
          create: [
            {
              url: image,
              isPrimary: true,
            },
          ],
        },
      },
    });
  }

  /* =======================================================
     FINAL RESULT
  ======================================================= */

  console.log('');

  console.log(
    '======================================'
  );

  console.log(
    '✅ SEED COMPLETE!'
  );

  console.log(
    '======================================'
  );

  console.log(
    '✅ 8 perfumes'
  );

  console.log(
    "✅ 10 men's unstitched suits"
  );

  console.log(
    '⭐ 4 featured perfumes'
  );

  console.log(
    "⭐ 4 featured men's suits"
  );

  console.log(
    '💰 Perfume prices updated in PKR'
  );

  console.log(
    "💰 All men's suits = PKR 4,500"
  );

  console.log(
    '📝 Complete perfume descriptions added'
  );

  console.log(
    '📝 Washan Wear description added to all suits'
  );

  console.log(
    '🗑️ Old unused products removed'
  );

  console.log(
    '======================================'
  );
}

/* =========================================================
   RUN
========================================================= */

main()
  .catch((error) => {
    console.error(
      '❌ Seed failed:',
      error
    );

    process.exit(1);
  })

  .finally(async () => {
    await prisma.$disconnect();
  });