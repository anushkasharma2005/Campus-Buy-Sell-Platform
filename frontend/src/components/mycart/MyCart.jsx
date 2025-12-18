import styles from "./MyCart.module.css";
import axios from "axios";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import ItemCard from "./ItemCardCart";


const backendUrl = "http://localhost:5003";

function MyCart() {
  let [cart, setcart] = useState([]);
  let [Amount, setTotalAmount] = useState(0);
  useEffect(() => {
    const fetchcart = async () => {
      try {
        const token = Cookies.get("token");
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        const response = await axios.get(`${backendUrl}/api/cart/getMycart`);
        setcart(Array.isArray(response.data.cart) ? response.data.cart : []);

        const totalAmount = response.data.cart.reduce((acc, item) => acc + item.price, 0);
        setTotalAmount(totalAmount);
      } catch (error) {
        console.error("There was an error fetching the cart!", error);
      }
    };


    fetchcart();
  }, []);

  const handleBuyAll = async () => {
    try {
      console.log("Buying all items");
      const token = Cookies.get("token");
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      await axios.post(`${backendUrl}/api/cart/buyAll`);
      alert("All items have been purchased successfully!");
      setcart([]);
    } catch (error) {
      console.error("There was an error buying all items!", error);
    }
  };

  return (
    <div className={`${styles.mainContainer}`}>
      <div className={`${styles.header}`}>
        <h1>My Cart</h1>
        <h2>Total Amount: Rs.{Amount}</h2>
      </div>
      <div className={`${styles.cartContainer}`}>
        {cart.length > 0 ? (
          cart.map((item) => <ItemCard key={item._id} info={item} />)
        ) : (
          <div>
            <h1>You have no items in your cart</h1>
          </div>
        )}
      </div>
      {cart.length > 0 && (
        <div className={`${styles.submitContainer}`}>
          <button className={`${styles.submitButton}`} onClick={() => handleBuyAll()}>
            Buy All Items
          </button>
        </div>
      )}
    </div>
  );
}

export default MyCart;
