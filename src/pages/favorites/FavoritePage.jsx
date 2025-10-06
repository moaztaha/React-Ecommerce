import { useContext } from "react";
import { CartContext } from "../../components/context/CartContext";
import PageTransition from "../../components/PageTransition";
import Product from "../../components/slideProducts/Product";
function FavoritePage() {
  const { favItems } = useContext(CartContext);


  return (
    <div>
      <PageTransition>
        <div className="cat-products">
          <div className="container">

            <div className="top-slide">
              <h3>Your Favorites</h3>
            </div>

            {favItems.length ===  0 ? (
                <h1>No Favorties Found</h1>
            ):(
                <div className="products">
                    {favItems.map((item) => {
                       return <Product item = {item}  key = {item.id}/>
                    })}
                </div>   
            )}

          </div>
        </div>
      </PageTransition>
    </div>
  );
}

export default FavoritePage;
