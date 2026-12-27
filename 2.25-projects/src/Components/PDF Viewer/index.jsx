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

// The PDF can't read CSS files, so its styles are written here

const pdfStyles = StyleSheet.create({
  page: { padding: 40 },
  title: { fontSize: 20, marginBottom: 16 },
  image: { width: 250, marginBottom: 16 },
  text: { fontSize: 12, marginBottom: 8 },
});

// The PDF library can't read .webp pictures, so we redraw the picture
// on a hidden canvas and save that drawing as a PNG
async function convertImageToPng(imageUrl) {
  const response = await fetch(imageUrl);
  if (!response.ok) throw new Error("Could not download the image");

  const imageFile = await response.blob();
  const bitmap = await createImageBitmap(imageFile);

  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.getContext("2d").drawImage(bitmap, 0, 0);

  return canvas.toDataURL("image/png");
}

// What the PDF page looks like
function ProductDocument({ product, pngImage }) {
  return (
    <Document title={product.title}>
      <Page size="A4" style={pdfStyles.page}>
        <Text style={pdfStyles.title}>{product.title}</Text>

        {pngImage ? (
          <Image style={pdfStyles.image} src={pngImage} />
        ) : (
          <Text style={pdfStyles.text}>Image not available</Text>
        )}

        <Text style={pdfStyles.text}>Description: {product.description}</Text>
        <Text style={pdfStyles.text}>Category: {product.category}</Text>
      </Page>
    </Document>
  );
}

// The preview and download button for the chosen product
function ProductPdfPanel({ product }) {
  // null = still preparing, "" = picture failed, any other text = the PNG
  const [pngImage, setPngImage] = useState(null);
  const panelRef = useRef(null);
  const imageUrl = product.images?.[0] ?? product.thumbnail;

  // Bring the panel into view so the user can see that the click worked
  useEffect(() => {
    panelRef.current.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    convertImageToPng(imageUrl)
      .then(setPngImage)
      .catch(() => setPngImage(""));
  }, [imageUrl]);

  const productDocument = (
    <ProductDocument product={product} pngImage={pngImage} />
  );

  return (
    <section className="pdf-panel" ref={panelRef}>
      {pngImage === null ? (
        <p>Preparing your PDF...</p>
      ) : (
        <>
          <PDFPreview width="100%" height={500}>
            {productDocument}
          </PDFPreview>

          <PDFDownloadLink
            className="download-link"
            document={productDocument}
            fileName={`${product.title}.pdf`}
          >
            {({ loading }) => (loading ? "Creating PDF..." : "Download PDF")}
          </PDFDownloadLink>
        </>
      )}
    </section>
  );
}

// The main page: loads the products and remembers which one was clicked
function PDFViewer() {
  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController(); // lets us cancel the request

    async function fetchProducts() {
      try {
        const response = await fetch(PRODUCTS_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`The server replied with status ${response.status}`);
        }

        const data = await response.json();
        setProducts(data.products ?? []);
      } catch (error) {
        if (error.name === "AbortError") return; // we cancelled it ourselves
        setErrorMessage(`Could not load products. ${error.message}`);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    fetchProducts();

    // Clean-up: cancel the request if this component is removed
    return () => controller.abort();
  }, []);

  const selectedProduct = products.find(
    (product) => product.id === selectedProductId,
  );
  const hasNoProducts = !isLoading && !errorMessage && products.length === 0;

  return (
    <main className="pdf-viewer">
      <h1>Product PDF Viewer</h1>

      {isLoading && <p>Loading products...</p>}
      {errorMessage && (
        <p className="error-message" role="alert">
          {errorMessage}
        </p>
      )}
      {hasNoProducts && <p>No products found.</p>}

      {selectedProduct && (
        // A new key makes React build a fresh panel for each product
        <ProductPdfPanel key={selectedProduct.id} product={selectedProduct} />
      )}

      <div className="product-grid">
        {products.map((product) => (
          <button
            type="button"
            className="product-card"
            key={product.id}
            onClick={() => setSelectedProductId(product.id)}
          >
            <img
              className="product-image"
              src={product.thumbnail}
              alt="" // the title below already describes it
              loading="lazy"
            />
            <strong>{product.title}</strong>
            <span>{product.description}</span>
          </button>
        ))}
      </div>
    </main>
  );
}

export default PDFViewer;
