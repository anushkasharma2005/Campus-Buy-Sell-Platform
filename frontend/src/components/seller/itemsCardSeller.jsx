import Card from "react-bootstrap/Card";
import styles from "./itemsCardSeller.module.css";
import axios from "axios";
import Cookies from "js-cookie";


const backendUrl = "http://localhost:5003";
function ItemCardSeller({ info }) {

  const CloseTransaction = async (itemId) => {
    console.log("itemId", itemId);
    try {
      const otp = prompt("Enter the OTP:");

      console.log("otp", otp);
      if (otp === "" || otp === null) {
        alert("Invalid OTP");
      }
      else
      {
        const token = Cookies.get("token");
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        const response = await axios.post(`${backendUrl}/api/seller/closeTransaction`, {
          itemId: itemId,
          otp: otp
        });
        if (response.status === 200) {
          alert("Transaction closed successfully");
          window.location.reload();
        } else {
          alert("Couldn't close this transaction");
          window.location.reload();
        }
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
            <b>Buyer:</b> {info.buyerId} <br />
            <b>Amount:</b> Rs.{info.amount}
            <br />
            <b>Status:</b> {info.status} <br />
          </Card.Text>
        </div>
        <div className={`${styles.rightContainer}`}>
          <button onClick={() => CloseTransaction(info.itemId)} className={`${styles.custom_button}`}>Close Transaction</button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ItemCardSeller;
