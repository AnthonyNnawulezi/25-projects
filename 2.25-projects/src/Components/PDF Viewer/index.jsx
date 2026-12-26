import { useEffect, useState } from "react";
import "./pdf-viewer.css";
import {
  Document,
  Page,
  View,
  PDFViewer as PDFPreview,
  PDFDownloadLink,
  Text,
  Image as PdfImage,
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
//     <main className="pdf-viewer-box">
//       <h1>PDF Viewer</h1>
//       {isLoading && <p>Loading... Please wait!!</p>}

//       <div className="products-container">
//         {products.length &&
//           products.map((product) => (
//             <div
//               //   onClick={() => handleShowPDF(product.id)}
//               onClick={() => setSelectedID(product.id)}
//               className="product-item"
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
//         <div>
//           <PDFPreview key={selectedProduct.id}>{productPDF}</PDFPreview>
//           <PDFDownloadLink
//             className="download-button-pdf"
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

function getProductImageUrl(product) {
  if (Array.isArray(product.images) && product.images.length > 0) {
    return product.images[0];
  }
  return product.thumbnail ?? "";
}

function sanitizeFileName(name) {
  return name.replace(/[^a-zA-Z0-9-_]+/g, "-").toLowerCase();
}

function ProductPdfDocument({ product }) {
  const imageUrl = getProductImageUrl(product);

  return (
    <Document>
      <Page size="A4" style={{ padding: 24 }}>
        <View style={{ gap: 12 }}>
          <Text style={{ fontSize: 20, fontWeight: "bold" }}>
            {product.title}
          </Text>
          {imageUrl && <PdfImage src={imageUrl} style={{ width: 220 }} />}
          <Text>Category: {product.category}</Text>
          <Text>Description: {product.description}</Text>
        </View>
      </Page>
    </Document>
  );
}

function PDFViewer() {
  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  async function fetchProducts() {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const response = await fetch(PRODUCTS_URL);
      if (!response.ok) {
        throw new Error(
          `Error fetching products (status ${response.status}). Please try again.`,
        );
      }

      const data = await response.json();
      const productList = Array.isArray(data.products) ? data.products : [];
      setProducts(productList);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to load products.",
      );
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  const selectedProduct = products.find(
    (product) => product.id === selectedProductId,
  );

  return (
    <main className="pdf-viewer-box">
      <h1>PDF Viewer</h1>

      {isLoading && <p>Loading products... Please wait.</p>}

      {!isLoading && errorMessage && (
        <p className="error-message" role="alert">
          {errorMessage}
        </p>
      )}

      {!isLoading && !errorMessage && products.length === 0 && (
        <p>No products available.</p>
      )}

      {!isLoading && !errorMessage && products.length > 0 && (
        <section className="products-container" aria-label="Products">
          {products.map((product) => {
            const isSelected = product.id === selectedProductId;
            const imageUrl = getProductImageUrl(product);

            return (
              <button
                key={product.id}
                type="button"
                className={`product-item ${isSelected ? "selected" : ""}`}
                onClick={() => setSelectedProductId(product.id)}
              >
                <p className="product-title">{product.title}</p>
                {imageUrl && (
                  <img
                    className="product-image"
                    src={imageUrl}
                    alt={product.title}
                  />
                )}
                <span className="product-description">
                  {product.description}
                </span>
              </button>
            );
          })}
        </section>
      )}

      {selectedProduct && (
        <section className="pdf-preview-section" aria-label="PDF Preview">
          <h2>Selected Product PDF</h2>

          <PDFPreview key={selectedProduct.id} width="100%" height={480}>
            <ProductPdfDocument product={selectedProduct} />
          </PDFPreview>

          <PDFDownloadLink
            className="download-button-pdf"
            document={<ProductPdfDocument product={selectedProduct} />}
            fileName={`${sanitizeFileName(selectedProduct.title)}.pdf`}
          >
            {({ loading }) => (loading ? "Preparing PDF..." : "Download PDF")}
          </PDFDownloadLink>
        </section>
      )}
    </main>
  );
}

export default PDFViewer;
