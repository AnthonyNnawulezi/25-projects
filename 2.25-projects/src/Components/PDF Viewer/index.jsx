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
//   const [selectedID, setSelectedID] = useState("");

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
//           <Image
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

// Returns a single image URL string from a product object

function getProductImageUrl(product) {
  if (Array.isArray(product.images) && product.images.length > 0) {
    return product.images[0];
  }
  return product.thumbnail ?? "";
}

export default PDFViewer;
