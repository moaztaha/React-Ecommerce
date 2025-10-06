import { useEffect, useState } from "react"
import HeroSlider from "../../components/HeroSlider"
import SlideProducts from "../../components/slideProducts/SlideProducts"
import "./home.css"
import PageTransition from "../../components/PageTransition";


const categories = [
  "smartphones",
  "mobile-accessories",
  "laptops",
  "tablets",
  "mens-watches",
  "sports-accessories",
]

function Home() {

  const [products,setProducts] = useState({})
  const [loading,setLoading] = useState(true)

  useEffect(()=>{
      const fetchProducts = async ()=> {
    try{
      const result = await Promise.all(
        categories.map(async(category)=> {
          const res = await fetch(`https://dummyjson.com/products/category/${category}`);
          const data = await res.json();
          return {[category] : data.products}
        })
      )

      const productsData = Object.assign({},...result)
      setProducts(productsData)

    } catch(error){
      console.log("Error fetch", error)
    }finally{
      setLoading(false)
    }
  }
    
  fetchProducts()

  },[])






  return (
    <PageTransition>
      <div>
        <HeroSlider />

        {loading ? (
          <p>Loading...</p>
        ):categories.map((category) => {
          return <SlideProducts data ={products[category]} title={category}/>
        })}

      </div>
    </PageTransition>


  )
}

export default Home
