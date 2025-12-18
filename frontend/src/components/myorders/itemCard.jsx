import Card from "react-bootstrap/Card";
import styles from "./itemCard.module.css";
import axios from "axios";
import Cookies from "js-cookie";


const backendUrl = "http://localhost:5003";
function ItemCard({ info }) {

  const regenrateOtp = async (itemId) => {
    try {
      console.log("Item ID: ", itemId);
      console.log("Order ID: ", info._id);
      const token = Cookies.get("token");
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      const response = await axios.post(`${backendUrl}/api/orders/regenerateOtp`, {
        orderId: info._id,
        itemId: itemId,
      });

      if (response.status === 200) {
        alert("New OTP: " + response.data.otp);
        window.location.reload();
      }
    } catch (error) {
      console.log("Error ", error);
    }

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
            <b>Amount:</b> Rs.{info.amount}
            <br />
            <b>Status:</b> {info.status} <br />
          </Card.Text>
        </div>
        <div className={`${styles.rightContainer}`}>
          <button onClick={() => regenrateOtp(info.itemId)}>Regenrate Otp</button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ItemCard;
