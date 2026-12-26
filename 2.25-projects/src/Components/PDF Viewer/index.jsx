import { useEffect, useState } from "react";
import "./pdf-viewer.css";
import {
  Document,
  Page,
  View,
  PDFViewer as PDFPreview,
  PDFDownloadLink,
  Text,
  Image,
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

function PDFViewer() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [products, setProducts] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchProducts() {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const response = await fetch(PRODUCTS_URL);
      if (!response.ok) {
        throw new Error(
          `Network error while fetching products (HTTP ${response.status})`,
        );
      }

      const data = await response.json();
      const productsList = data.products ?? [];

      setProducts(productsList);
      // Clear any previous selection — it may point to a product
      // that no longer exists after a retry.
      setSelectedId(null);
    } catch (error) {
      console.error(error);
      // Store a string, so rendering `{errorMessage}` can never throw.
      setErrorMessage(
        error.message || "Could not load products. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  // Derived value: never stored, always fresh.
  const selectedProduct = products.find((product) => product.id === selectedId);

  // Memoize the PDF document so it's only rebuilt when the selected
  // product actually changes — not on unrelated state updates.
  const productDocument = useMemo(() => {
    if (!selectedProduct) return null;

    const imageUrl = getProductImageUrl(selectedProduct);

    return (
      <Document>
        <Page>
          <View>
            <Text>{selectedProduct.title}</Text>
            {/* Only render <Image> when we actually have a URL */}
            {imageUrl && <Image source={imageUrl} />}
            <Text>Description: {selectedProduct.description}</Text>
            <Text>Category: {selectedProduct.category}</Text>
          </View>
        </Page>
      </Document>
    );
  }, [selectedProduct]);

  // ---- Rendering: one branch per screen state --------------------------

  // 1) Loading
  if (isLoading) {
    return (
      <main className="pdf-viewer-box">
        <h1>PDF Viewer</h1>
        <p>Loading... Please wait!!</p>
      </main>
    );
  }

  // 2) Error — now actually rendered, with a retry button
  if (errorMessage) {
    return (
      <main className="pdf-viewer-box">
        <h1>PDF Viewer</h1>
        <p role="alert">{errorMessage}</p>
        <button type="button" onClick={fetchProducts}>
          Try Again
        </button>
      </main>
    );
  }

  // 3) Success
  return (
    <main className="pdf-viewer-box">
      <h1>PDF Viewer</h1>

      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <div className="products-container">
          {products.map((product) => (
            <button
              key={product.id}
              type="button"
              className="product-item"
              onClick={() => setSelectedId(product.id)}
            >
              <p>{product.title}</p>
              <img
                className="product-image"
                src={getProductImageUrl(product)}
                alt={product.title}
              />
              <span>{product.description}</span>
            </button>
          ))}
        </div>
      )}

      {selectedProduct && productDocument && (
        <div>
          {/* key forces a remount so the heavy PDF preview refreshes */}
          <PDFPreview key={selectedProduct.id}>{productDocument}</PDFPreview>
          <PDFDownloadLink
            className="download-button-pdf"
            document={productDocument}
            fileName={`${selectedProduct.title}.pdf`}
          >
            Download PDF
          </PDFDownloadLink>
        </div>
      )}
    </main>
  );
}

export default PDFViewer;
