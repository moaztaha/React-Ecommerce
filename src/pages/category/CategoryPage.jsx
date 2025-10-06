import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Product from "../../components/slideProducts/Product";
import "./category.css";
import PageTransition from "../../components/PageTransition";

function CategoryPage() {
  const { category } = useParams();
  const [catProducts, setCatProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/category/${category}`)
      .then((res) => res.json())
      .then((data) => {
        setCatProducts(data);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [category]);

  console.log(catProducts);

  return (

      <PageTransition key={category}>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="cat-products">
          <div className="container">

            <div className="top-slide">
              <h3>{category}</h3>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Molestias, voluptates?
              </p>
            </div>

            <div className="products">
              {catProducts.products?.map((item, index) => {
                return <Product item={item} index={index} />;
              })}
            </div>
          </div>
        </div>
      )}
      </PageTransition>
  );
}

export default CategoryPage;
