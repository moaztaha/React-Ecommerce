import { Route, Routes } from "react-router-dom";
import BtmHeader from "./components/header/BtmHeader";
import TopHeader from "./components/header/TopHeader";
import Home from "./pages/home/Home"
import ProductDetails from "./pages/productDetails/ProductDetails";
import Cart from "./pages/cart/Cart";
import { Toaster } from "react-hot-toast";
import ScrollTop from "./components/ScrollTop";
import { AnimatePresence } from "framer-motion";
import CategoryPage from "./pages/category/CategoryPage";
import SearchResults from "./pages/SearchResults";
import FavoritePage from "./pages/favorites/FavoritePage";



function App() {
  return (
    <>
      <header>
        <TopHeader />
        <BtmHeader />
      </header>
      <main>
<Toaster position="bottom-right" toastOptions={{
  style:{
    backgroundColor:"#e9e9e9",
    borderRadius:"5px",
    padding:"15px"
  }
}}/>
<ScrollTop />

<AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/cart" element={<Cart />}/>
          <Route path="/favorite" element={<FavoritePage />}/>
          <Route path="/search" element={<SearchResults />}/>
          <Route path="/products/:id" element={<ProductDetails />}/>
          <Route path="/category/:category" element={<CategoryPage />}/> 
        </Routes>
</AnimatePresence>

      </main> 

      
    </>
  );
}

export default App;
