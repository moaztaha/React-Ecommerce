import { IoMenu } from "react-icons/io5";
import { FaAngleDown } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PiSignOutBold } from "react-icons/pi";
import { BsPersonPlusFill } from "react-icons/bs";

const navLinks = [
  {title:"Home", link:"/"},
  {title:"About", link:"/about"},
  {title:"Accessories", link:"/accessories"},
  {title:"Blog", link:"/blog"},
  {title:"Contact", link:"/contact"},
]

export default function BtmHeader() {
  const location = useLocation()
  const [categories,setCategories] = useState([])
  const [isCategoryActive,setIsCategoryActive] = useState(false)

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
    .then((res) => res.json())
    .then((data) => setCategories(data))
  },[])

  useEffect(()=>{
    setIsCategoryActive(false)
  },[location])


  return(
    <div className="btm-header">
      <div className="container">
        <nav className="nav">

          <div className="category-nav">

            <div className="category-btn" onClick={()=> setIsCategoryActive(!isCategoryActive)}>
              <IoMenu />
              <p>Browe Category</p>
              <FaAngleDown />
            </div>

            <div className={`category-list ${ isCategoryActive ? "active": "" }`}>
              {categories.map((category) => {
                return <Link key={category.slug} to={`category/${category.slug}`}>{category.name}</Link>
              })}
            </div>

          </div>

          <div className="nav-links">
              {navLinks.map((link) => {
                return <li key={link.title} className={location.pathname === link.link ? "active" : ""}><Link to={link.link}>{link.title}</Link></li>
              })}
          </div>

        </nav>

        <div className="btm-header-i">
          <Link to="/"><PiSignOutBold /></Link>
          <Link to="/"><BsPersonPlusFill /></Link>
        </div>

      </div>
    </div>
  )
}
