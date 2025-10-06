import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import Product from "../components/slideProducts/Product";

function SearchResults() {
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(true);
  const query = new URLSearchParams(useLocation().search).get("q");

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${query}`
        );
        const data = await res.json();
        setSearchResult(data.products || []);
      } catch (error) {
        console.log("error is:", error);
      } finally {
        setLoading(false);
      }
    };
    if (query) fetchResult();
  }, [query]);

  console.log(searchResult);

  return (
    <PageTransition key={query}>
      {loading ? (
        <p>Loading...</p>
      ) : searchResult.length > 0 ? (
        
        <div className="cat-products">
          <div className="container">
            <div className="top-slide">
              <h3> Result for : {query} </h3>
            </div>

            <div className="products">
              {searchResult.map((item, index) => {
                return <Product item={item} index={index} />;
              })}
            </div>
          </div>
        </div>
      
      ) : <div className="container"><h1>No Result Found</h1></div>}
    </PageTransition>
  );
}

export default SearchResults;
