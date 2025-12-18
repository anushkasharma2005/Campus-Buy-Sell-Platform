import Card from "react-bootstrap/Card";
import axios from "axios";
import Cookies from "js-cookie";
import styles from "./ItemCardCart.module.css";

const backendUrl = "http://localhost:5003";

function ItemCardCart({ info }) {

   const handleBuy = async (itemId) => {
      try {
        const token = Cookies.get("token");
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        const response = await axios.post(`${backendUrl}/api/orders/addOrder`, {
          itemId: itemId,
        });
  
        if (response.status === 200) {
          alert("Item bought successfully, otp is :", response.data.otp);
          window.location.reload();
        } else {
          alert("Couldn't buy this item");
          window.location.reload(); 
        }
      } catch (error) {
        console.log("Error ", error);
      }
    };

  const handleDelete = async(itemId) => {
    try {
      const token = Cookies.get("token");
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      const response = await axios.post(`${backendUrl}/api/cart/removeFromCart`, {
        itemId: itemId,
      });

      if (response.status === 200) {
        alert("Item removed successfully");
        window.location.reload();
      }
      else{
        alert("Couldn't remove this item");
        window.location.reload();
      }
    } catch (error) {
      console.log("Error ", error);
    }
  }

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
            <b>Description:</b> {info.description} <br />
            <b>Quantity:</b> {info.quantity}
            <br />
          </Card.Text>
        </div>
        <div className={`${styles.rightContainer}`}>
          <button onClick={() => handleBuy(info._id)} className={`${styles.custom_button}`}>Buy Item</button>
          <button onClick={() => handleDelete(info._id)} className={`${styles.custom_button}`}>Delete</button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ItemCardCart;
