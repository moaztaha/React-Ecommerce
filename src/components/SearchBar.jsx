import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";

function SearchBar() {
  const [searchBar, setSearchBar] = useState("");
  const [suggestion, setSuggestion] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (searchBar.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchBar.trim())}`);
    }
    setSuggestion([]);
  };

  useEffect(() => {
    const fetchsuggestion = async () => {
      if (!searchBar.trim()) {
        setSuggestion([]);
        return;
      }

      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${searchBar}`
        );
        const data = await res.json();
        setSuggestion(data.products.slice(0, 5) || []);
      } catch (error) {
        console.error("error is:", error);
        setSuggestion([]);
      }
    };
    const debounce = setTimeout(() => {
      fetchsuggestion();
    }, 300);

    return () => clearTimeout(debounce);
  }, [searchBar]);

  console.log(suggestion);
  useEffect(() => {
    setSuggestion([]);
    setSearchBar('');
  }, [location]);
  return (
    <div className="searchBox-container">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search for products"
          value={searchBar}
          onChange={(e) => setSearchBar(e.target.value)}
        />
        <button type="submit">
          {" "}
          <FaSearch />{" "}
        </button>
      </form>

      {suggestion.length > 0 && (
        <ul className="suggestion">
          {suggestion.map((item) => {
            return (
              <Link to={`/products/${item.id}`}>
                {" "}
                <li key={item.id}>
                  {" "}
                  <img src={item.images[0]} alt="" /> <span>{item.title}</span>{" "}
                </li>
                ;
              </Link>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;
