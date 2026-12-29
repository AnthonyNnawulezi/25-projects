import { useEffect, useMemo, useRef, useState } from "react";
import "./pdf-viewer.css";
import {
  Document,
  Page,
  View,
  PDFViewer as PDFPreview,
  PDFDownloadLink,
  Text,
  Image,
  StyleSheet,
} from "@react-pdf/renderer";

const PRODUCTS_URL = "https://dummyjson.com/products";

// function PDFViewer() {
//   const [isLoading, setIsLoading] = useState(false);
//   const [errors, setErrors] = useState("");
//   const [products, setProducts] = useState([]);
//   //   const [showPDF, setShowPDF] = useState(false);
//   const [selectedID, setSelectedID] = useState(null);

//   async function fetchProducts() {
//     try {
//       setIsLoading(true);
//       setErrors("");

//       const response = await fetch(PRODUCTS_URL);

//       if (!response.ok)
//         throw new Error(
//           `Error fetching Products, please check your network. ${response.status}`,
//         );

//       const data = await response.json();
//       const productsLists = data.products ?? [];
//       setProducts(productsLists);
//     } catch (error) {
//       setErrors(error);
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   //   function handleShowPDF(productID) {
//   // const isMatch = products.some(
//   //   (productItem) => productID === productItem.id,
//   // );
//   //   if (isMatch) setShowPDF(true);
//   // setSelectedID(productID);
//   // console.log("it a match:", isMatch);
//   //   }

//   const selectedProduct = products.find((product) => product.id === selectedID);
//   //   if (isMatch) setShowPDF(true);

//   const productPDF = selectedProduct && (
//     <Document>
//       <Page>
//         <View>
//           <Text>{selectedProduct.title}</Text>
//           <PdfImage
//             source={selectedProduct.images?.[0] ?? selectedProduct.thumbnail}
//             alt={selectedProduct.title}
//             aria-label={selectedProduct.title}
//           />
//           <Text>Description: {selectedProduct.description}</Text>
//           <Text>Category: {selectedProduct.category}</Text>
//         </View>
//       </Page>
//     </Document>
//   );

//   {
//     errors && <p>{errors}</p>;
//   }

//   return (
//     <main className="pdf-viewer">
//       <h1>PDF Viewer</h1>
//       {isLoading && <p>Loading... Please wait!!</p>}

//       <div className="products-container">
//         {products.length &&
//           products.map((product) => (
//             <div
//               //   onClick={() => handleShowPDF(product.id)}
//               onClick={() => setSelectedID(product.id)}
//               className="product-card"
//               key={product.id}
//             >
//               <p>{product.title}</p>
//               <img
//                 className="product-image"
//                 src={product.images?.[0] ?? product.thumbnail}
//                 alt=""
//               />
//               <span>{product.description}</span>
//             </div>
//           ))}
//       </div>

//       {selectedProduct && (
//         <div className="pdf-panel">
//           <PDFPreview key={selectedProduct.id}>{productPDF}</PDFPreview>
//           <PDFDownloadLink
//             className="download-link"
//             document={productPDF}
//             fileName={`${selectedProduct.title}.pdf`}
//           >
//             Download PDF
//           </PDFDownloadLink>
//         </div>
//       )}
//     </main>
//   );
// }

import { useEffect, useState } from "react";

import {
  BlobProvider,
  Document,
  Image as PdfImage,
  Page,
  Text,
} from "@react-pdf/renderer";

import "./pdf-viewer.css";

const PRODUCTS_URL = "https://dummyjson.com/products";

// Retrieve one image URL from the product.
function getImageUrl(product) {
  return product.images?.[0] || product.thumbnail || null;
}

// Convert WebP images into PNG images for the PDF.
async function convertImageToPng(url) {
  const photo = new Image();

  // Request permission to process the external image.
  photo.crossOrigin = "anonymous";

  // Load the image.
  photo.src = url;

  // Wait until the browser has decoded the image.
  await photo.decode();

  // Limit the image dimensions while preserving its proportions.
  const scale = Math.min(
    1,
    800 / Math.max(photo.naturalWidth, photo.naturalHeight)
  );

  // Create a temporary canvas.
  const canvas = document.createElement("canvas");

  canvas.width = Math.max(
    1,
    Math.round(photo.naturalWidth * scale)
  );

  canvas.height = Math.max(
    1,
    Math.round(photo.naturalHeight * scale)
  );

  // Retrieve the canvas drawing tools.
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Cannot prepare the image.");
  }

  // Draw the product image onto the canvas.
  context.drawImage(
    photo,
    0,
    0,
    canvas.width,
    canvas.height
  );

  // Return the image in PNG format.
  return canvas.toDataURL("image/png");
}

// Define the contents and appearance of the PDF document.
function ProductDocument({ product, image }) {
  return (
    <Document title={product.title}>
      <Page
        size="A4"
        style={{
          padding: 42,
          fontSize: 12,
          lineHeight: 1.5,
        }}
      >
        {/* Display the product title. */}
        <Text
          style={{
            fontSize: 23,
            marginBottom: 12,
          }}
        >
          {product.title}
        </Text>

        {/* Display the product category. */}
        <Text>Category: {product.category}</Text>

        {/* Display the image or a fallback message. */}
        {image ? (
          <PdfImage
            src={image}
            style={{
              width: 230,
              height: 230,
              objectFit: "contain",
              marginVertical: 20,
            }}
          />
        ) : (
          <Text style={{ marginVertical: 20 }}>
            Image unavailable
          </Text>
        )}

        {/* Display the product description. */}
        <Text>Description: {product.description}</Text>
      </Page>
    </Document>
  );
}

// Prepare and display the selected product's PDF.
function ProductPreview({ product }) {
  const imageUrl = getImageUrl(product);

  // Store the converted PNG image.
  const [image, setImage] = useState(null);

  // Track whether an image is being prepared.
  const [isPreparingImage, setIsPreparingImage] =
    useState(Boolean(imageUrl));

  useEffect(() => {
    // Skip conversion when the product has no image.
    if (!imageUrl) return;

    let cancelled = false;

    // Convert the selected product's image.
    async function prepareImage() {
      try {
        const png = await convertImageToPng(imageUrl);

        if (!cancelled) {
          setImage(png);
        }
      } catch {
        // Allow a text-only PDF if conversion fails.
        if (!cancelled) {
          setImage(null);
        }
      } finally {
        if (!cancelled) {
          setIsPreparingImage(false);
        }
      }
    }

    prepareImage();

    // Ignore outdated results when the selection changes.
    return () => {
      cancelled = true;
    };
  }, [imageUrl]);

  // Wait for image preparation before generating the PDF.
  if (isPreparingImage) {
    return (
      <p role="status">Preparing product image…</p>
    );
  }

  // Generate one PDF for both preview and download.
  return (
    <BlobProvider
      document={
        <ProductDocument
          product={product}
          image={image}
        />
      }
    >
      {({ url, loading, error }) => {
        // Display PDF generation errors.
        if (error) {
          return (
            <p role="alert">
              Could not create the PDF.
            </p>
          );
        }

        // Wait until the PDF is ready.
        if (loading || !url) {
          return (
            <p role="status">Creating PDF…</p>
          );
        }

        return (
          <section className="pdf-preview">
            <h2>{product.title}</h2>

            {!image && (
              <p>
                The photo was unavailable. The PDF
                includes the product details.
              </p>
            )}

            {/* Download the generated PDF. */}
            <a
              href={url}
              download={`product-${product.name}.pdf`}
            >
              Download PDF
            </a>

            {/* Preview the same generated PDF. */}
            <iframe
              src={url}
              title={`PDF preview for ${product.title}`}
            />
          </section>
        );
      }}
    </BlobProvider>
  );
}

// Main application component.
export default function ProductPdfViewer() {
  // Store all products received from the API.
  const [products, setProducts] = useState([]);

  // Store the ID of the selected product.
  const [selectedProductId, setSelectedProductId] =
    useState(null);

  // Track the initial API request.
  const [isLoading, setIsLoading] = useState(true);

  // Store a readable error message.
  const [errorMessage, setErrorMessage] = useState("");

  // Fetch products when the component mounts.
  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_URL, {
          signal: controller.signal,
        });

        // Check whether the HTTP request succeeded.
        if (!response.ok) {
          throw new Error(
            `Could not load products (HTTP ${response.status}).`
          );
        }

        const data = await response.json();

        // Ensure the API returned an array.
        if (!Array.isArray(data.products)) {
          throw new Error("Invalid product list.");
        }

        setProducts(data.products);
      } catch (error) {
        // Ignore errors from cancelled requests.
        if (!controller.signal.aborted) {
          setErrorMessage(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    // Cancel unfinished requests when leaving the component.
    return () => controller.abort();
  }, []);

  // Display the loading message.
  if (isLoading) {
    return <p role="status">Loading products…</p>;
  }

  // Display any API error.
  if (errorMessage) {
    return <p role="alert">{errorMessage}</p>;
  }

  // Handle an empty products array.
  if (products.length === 0) {
    return <p>No products found.</p>;
  }

  // Derive the selected product from the existing state.
  const selectedProduct = products.find(
    (product) => product.id === selectedProductId
  );

  return (
    <main className="product-viewer">
      <h1>Product PDF viewer</h1>

      <div className="viewer-layout">
        <div className="product-list">
          {products.map((product) => {
            const imageUrl = getImageUrl(product);

            return (
              <button
                key={product.id}
                type="button"
                className="product-card"
                aria-pressed={
                  product.id === selectedProductId
                }
                onClick={() =>
                  setSelectedProductId(product.id)
                }
              >
                <strong>{product.title}</strong>

                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt=""
                    loading="lazy"
                  />
                )}

                <span>{product.description}</span>
              </button>
            );
          })}
        </div>

        {/* Display the selected product's PDF. */}
        {selectedProduct ? (
          <ProductPreview
            key={selectedProduct.id}
            product={selectedProduct}
          />
        ) : (
          <p>Select a product to preview its PDF.</p>
        )}
      </div>
    </main>
  );
}

export default PDFViewer;
