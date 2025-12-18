import React from "react";
import styles from "./Search.module.css";
import axios from "axios";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import ItemCardSearch from "./ItemCardSearch";

const backendUrl = "http://localhost:5003";

function Search({ user }) {
  const navigate = useNavigate();

  // Declaring the states
  const [filters, setFilters] = useState({
    name: "",
    category: "",
    price: "",
  });
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);

  // useEffect to fetch the items from the backend
  useEffect(() => {
    const token = Cookies.get("token");
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    const fetchItems = async () => {
      try {
        const response = await axios.get(
          `${backendUrl}/api/search/getAllItems`
        );
        setItems(Array.isArray(response.data.items) ? response.data.items : []);
        setFilteredItems(response.data.items); // Set the fetched items initially
        console.log("Items:", response.data.items);
      } catch (error) {
        console.error("Error fetching all items:", error);
      }
    };

    fetchItems();
  }, []);

  useEffect(() => {
    // Filter items based on the selected filters
    let filteredItems = [...items];

    if (filters.name) {
      filteredItems = filteredItems.filter((item) =>
        item.name.toLowerCase().includes(filters.name.toLowerCase())
      );
    }
    if (filters.category) {
      filteredItems = filteredItems.filter((item) =>
        item.category.toLowerCase().includes(filters.category.toLowerCase())
      );
    }
    if (filters.price) {
      filteredItems = filteredItems.filter(
        (item) => item.price === filters.price
      );
    }

    setFilteredItems(filteredItems); // Update filteredItems instead of items
  }, [filters, items]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters({
      ...filters,
      [name]: value,
    });
  };

  const handelItemsPage = (item) => {
    navigate("/itemsPage", { state: { item: item } });
  };

  return (
    <div className={`${styles.mainContainer}`}>
      <div className={`${styles.topContainer}`}>
        <div className={`${styles.searchBarContainer}`}>
          <h1>Search</h1>
          <input
            type="text"
            name="name"
            value={filters.name}
            onChange={handleFilterChange}
            placeholder="Search by name"
          />
        </div>
        <div className={`${styles.filtersContainer}`}>  
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
          >
            <option value="">Select Category</option>
            <option value="Eatables">Eatables</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="General">General</option>
            {/* Add more categories as needed */}
          </select>
        </div>
      </div>
      <div className={`${styles.itemContainer}`}>
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div
              key={item._id}
              onClick={() => handelItemsPage(item)}
              style={{ cursor: "pointer" }}
            >
              <ItemCardSearch info={item} />
            </div>
          ))
        ) : (
          <div>
            <h1>No items found</h1>
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;

