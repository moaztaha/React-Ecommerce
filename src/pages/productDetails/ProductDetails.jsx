import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import SlideProducts from "../../components/slideProducts/SlideProducts";
import "./productDetails.css";
import ProductItems from "./ProductItems";
import ProductImages from "./ProductImages";
import PageTransition from "../../components/PageTransition";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedPro, setRelatedPro] = useState([]);
  const [loadingRelatedPro, setLoadingRelatedPro] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (!product) return;
    fetch(`https://dummyjson.com/products/category/${product.category}`)
      .then((res) => res.json())
      .then((data) => {
        setRelatedPro(data.products);
      })
      .catch((error) => console.log(error))
      .finally(() => setLoadingRelatedPro(false));
  }, [product?.category]);

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product Not Found</p>;

  return (
    <PageTransition key={id}>
      <div>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="item-details">
            <div className="container">
              <ProductImages product={product} />
              <ProductItems product={product} />
            </div>
          </div>
        )}

        {loadingRelatedPro ? (
          <p>Loading...</p>
        ) : (
          <SlideProducts
            key={product.category}
            title={product.category}
            data={relatedPro}
          />
        )}
      </div>
    </PageTransition>
  );
}

export default ProductDetails;
