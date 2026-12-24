import { useEffect, useState } from "react";
import "./pdf-viewer.css";
import { Document, Page, View } from "@react-pdf/renderer";

function PDFViewer() {
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState("");
  const [products, setProducts] = useState([]);
  const [showPDF, setShowPDF] = useState(false);
  const PRODUCTS_URL = "https://dummyjson.com/products";

  async function fetchProducts() {
    try {
      setIsLoading(true);
      setErrors("");

      const response = await fetch(PRODUCTS_URL);

      if (!response.ok)
        throw new Error(
          `Error fetching Products, please check your network. ${response.status}`,
        );

      const data = await response.json();
      const productsLists = data.products ?? [];
      setProducts(productsLists);

      console.log("Products:", productsLists);
    } catch (error) {
      setErrors(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <main className="pdf-viewer-box">
      <h1>PDF Viewer</h1>
      <div className="products-container">
        {products.length &&
          products.map((product) => (
            <div
              onClick={() => showPDF(true)}
              className="product-item"
              key={product.id}
            >
              <p>{product.title}</p>
              <img
                className="product-image"
                src={product.images ?? product.thumbnail}
                alt=""
              />
              <span>{product.description}</span>
            </div>
          ))}
      </div>

      {showPDF && (
        <Document>
          <Page>
            <View></View>
          </Page>
        </Document>
      )}
    </main>
  );
}

export default PDFViewer;
