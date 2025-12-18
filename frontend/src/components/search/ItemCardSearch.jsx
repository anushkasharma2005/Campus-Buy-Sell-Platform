import Card from "react-bootstrap/Card";
import axios from "axios";
import Cookies from "js-cookie";
import styles from "./ItemCardSearch.module.css";

const backendUrl = "http://localhost:5003";

function ItemCardSearch({ info }) {
  const handleBuy = async (itemId) => {
    try {
      const token = Cookies.get("token");
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      const response = await axios.post(`${backendUrl}/api/orders/addOrder`, {
        itemId: itemId,
      });

      if (response.status === 200) {
        alert("Item bought successfully and otp is: ", response.data.otp);
        window.location.reload();
      } else {
        alert("Couldn't buy this item");
        window.location.reload(); 
      }
    } catch (error) {
      console.log("Error ", error);
    }
  };

  const handleAddToCart = async (itemId) => {
    const token = Cookies.get("token");
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const response = await axios.post(`${backendUrl}/api/cart/addToCart`, {
      itemId: itemId,
    });

    if (response.status === 200) {
      alert("Item added to cart successfully");
    }
    else {
      alert("Couldn't add this item to cart");
    }

    console.log("Adding item to cart with ID:", itemId);
  };

  return (
    <Card className={`${styles.cardContainer}`}>
      <Card.Body className={`${styles.cardBody}`}>
        <div className={`${styles.leftContainer}`}>
          <Card.Title className={`${styles.heading}`}>
            {" "}
            <b>{info.name}</b>
          </Card.Title>
          <Card.Text className={`${styles.cardText}`}>
            <b>Seller:</b> {info.sellerId} <br />
            <b>Category:</b> {info.category} <br />
            <b>Amount:</b> Rs.{info.price} <br />
            <br />
          </Card.Text>
        </div>
        <div className={`${styles.rightContainer}`}>
          <button onClick={() => handleBuy(info._id)} className={`${styles.custom_button}`}>Buy Item</button>
          <button onClick={() => handleAddToCart(info._id)} className={`${styles.custom_button}`}>Add to Cart</button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ItemCardSearch;
