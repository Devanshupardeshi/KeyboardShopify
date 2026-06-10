const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const storefrontAccessToken = process.env.NEXT_PUBLIC_SHOPIFY_STORE_ACCESS_TOKEN;

async function shopifyFetch({ query, variables }) {
  try {
    const result = await fetch(`https://${domain}/api/2024-01/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': storefrontAccessToken,
      },
      body: JSON.stringify({ query, variables }),
    });

    return {
      status: result.status,
      body: await result.json(),
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      status: 500,
      error: 'Error receiving data',
    };
  }
}

export async function getProducts() {
  // IF NO CREDENTIALS, RETURN MOCK DATA FOR LOCAL DEV
  if (!domain || !storefrontAccessToken) {
    console.warn("Shopify Credentials Missing. Using Mock Data.");
    return [
      {
        id: "gid://shopify/Product/0001",
        title: "KeyFor Graphite Edition",
        handle: "keyfor-graphite",
        priceRange: { minVariantPrice: { amount: "249.0", currencyCode: "USD" } },
        images: { edges: [{ node: { url: "/assets/p1.jpeg" } }] },
        variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/0001" } }] }
      },
      {
        id: "gid://shopify/Product/0002",
        title: "KeyFor Raw Aluminum",
        handle: "keyfor-raw",
        priceRange: { minVariantPrice: { amount: "259.0", currencyCode: "USD" } },
        images: { edges: [{ node: { url: "/assets/p2.jpeg" } }] },
        variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/0002" } }] }
      },
      {
        id: "gid://shopify/Product/0003",
        title: "KeyFor Obsidian Ink",
        handle: "keyfor-obsidian",
        priceRange: { minVariantPrice: { amount: "279.0", currencyCode: "USD" } },
        images: { edges: [{ node: { url: "/assets/p3.jpeg" } }] },
        variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/0003" } }] }
      }
    ];
  }

  const query = `
    {
      products(first: 3) {
        edges {
          node {
            id
            title
            handle
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 1) {
              edges {
                node {
                  url
                }
              }
            }
            variants(first: 1) {
              edges {
                node {
                  id
                }
              }
            }
          }
        }
      }
    }
  `;

  const response = await shopifyFetch({ query });
  return response.body.data.products.edges.map((edge) => edge.node);
}

export async function getCollectionByHandle(handle) {
  // IF NO CREDENTIALS, RETURN MOCK DATA FOR LOCAL DEV
  if (!domain || !storefrontAccessToken) {
    console.warn(`Shopify Credentials Missing. Using Mock Data for collection: ${handle}.`);
    
    // Custom Mock for Collection 1
    if (handle === "collection1") {
      return {
        title: "Collection 1",
        description: "A premium series featuring our most versatile mechanical keyboards.",
        products: [
          {
            id: "gid://shopify/Product/0001",
            title: "Product 1",
            handle: "p1",
            priceRange: { minVariantPrice: { amount: "249.0", currencyCode: "USD" } },
            images: { edges: [{ node: { url: "/assets/p1.jpeg" } }] },
            variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/0001" } }] }
          },
          {
            id: "gid://shopify/Product/0002",
            title: "Product 2",
            handle: "p2",
            priceRange: { minVariantPrice: { amount: "259.0", currencyCode: "USD" } },
            images: { edges: [{ node: { url: "/assets/p2.jpeg" } }] },
            variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/0002" } }] }
          }
        ]
      };
    }

    // Custom Mock for Collection 2
    if (handle === "collection2") {
      return {
        title: "Collection 2",
        description: "Exquisite craftsmanship and acoustic perfection.",
        products: [
          {
            id: "gid://shopify/Product/0003",
            title: "Product 3",
            handle: "p3",
            priceRange: { minVariantPrice: { amount: "279.0", currencyCode: "USD" } },
            images: { edges: [{ node: { url: "/assets/p3.jpeg" } }] },
            variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/0003" } }] }
          }
        ]
      };
    }

    // Default Generic Mock
    return null;
  }

  const query = `
    query getCollectionByHandle($handle: String!) {
      collectionByHandle(handle: $handle) {
        title
        description
        image {
          url
        }
        products(first: 20) {
          edges {
            node {
              id
              title
              handle
              priceRange {
                minVariantPrice {
                  amount
                  currencyCode
                }
              }
              images(first: 1) {
                edges {
                  node {
                    url
                  }
                }
              }
              variants(first: 1) {
                edges {
                  node {
                    id
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  const response = await shopifyFetch({ query, variables: { handle } });
  
  if (!response.body.data?.collectionByHandle) {
    return null;
  }

  const collection = response.body.data.collectionByHandle;
  return {
    title: collection.title,
    description: collection.description,
    image: collection.image?.url,
    products: collection.products.edges.map((edge) => edge.node)
  };
}

export async function getCollections() {
  // IF NO CREDENTIALS, RETURN MOCK DATA FOR LOCAL DEV
  if (!domain || !storefrontAccessToken) {
    console.warn("Shopify Credentials Missing. Using Mock Collections Data.");
    return [
      {
        id: "gid://shopify/Collection/0001",
        title: "Collection 1",
        handle: "collection1",
        description: "Tactile precision and acoustic mastery.",
        image: { url: "/assets/p1.jpeg" }
      },
      {
        id: "gid://shopify/Collection/0002",
        title: "Collection 2",
        handle: "collection2",
        description: "Minimalist aesthetics for technical work.",
        image: { url: "/assets/p2.jpeg" }
      }
    ];
  }

  const query = `
    {
      collections(first: 10) {
        edges {
          node {
            id
            title
            handle
            description
            image {
              url
            }
          }
        }
      }
    }
  `;

  const response = await shopifyFetch({ query });
  return response.body.data.collections.edges.map((edge) => edge.node);
}

export async function checkout(variantId) {
  // LOCAL DEV FALLBACK: Just alert "Buy Now Clicked"
  if (!domain || !storefrontAccessToken) {
    alert("Buy Now clicked! In production, this redirects to your Shopify Checkout.\n\nAdd your .env.local credentials to enable the live headless API.");
    return null;
  }

  const query = `
    mutation cartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart {
          checkoutUrl
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const variables = {
    input: {
      lines: [{ merchandiseId: variantId, quantity: 1 }],
    },
  };

  const response = await shopifyFetch({ query, variables });
  
  if (response.body.errors) {
    console.error('Shopify API Errors:', response.body.errors);
    alert(`Shopify Error: ${response.body.errors[0].message}`);
    return null;
  }

  const cartData = response.body.data?.cartCreate;

  if (cartData?.userErrors?.length > 0) {
    console.error('Cart User Errors:', cartData.userErrors);
    alert(`Cart Error: ${cartData.userErrors[0].message}`);
    return null;
  }

  if (!cartData?.cart?.checkoutUrl) {
    console.error('Checkout URL missing in response:', response.body);
    alert('Checkout failed: Check your token permissions for "unauthenticated_read_product_listings" and "unauthenticated_write_checkouts".');
    return null;
  }

  return cartData.cart.checkoutUrl;
}
