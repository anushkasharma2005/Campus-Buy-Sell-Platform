import { useLocation } from "react-router-dom";
import styles from "./itemspage.module.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import axios from "axios";
import Cookies from "js-cookie";

const backendUrl = "http://localhost:5003";

const ItemsPage = () => {
  const location = useLocation();
  const item = location.state?.item; // Access the item data

  if (!item) {
    return <div>No item found!</div>;
  }

  const handleBuy = async (itemId) => {
    try {
      const token = Cookies.get("token");
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      const response = await axios.post(`${backendUrl}/api/orders/addOrder`, {
        itemId: itemId,
      });

      if (response.status === 200) {
        alert("Item bought successfully");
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
    } else {
      alert("Couldn't add this item to cart");
    }

    console.log("Adding item to cart with ID:", itemId);
  };

  return (
    <div className={`${styles.mainContainer}`}>
      <div>
        <h1 className={`${styles.heading}`}>{item?.name}</h1>
      </div>
      <div className={`${styles.Infocontainer}`}>
        <Container className={`${styles.table}`}>
          <Row className={`${styles.rows}`}>
            <Col className={`${styles.cols}`}>Price</Col>
            <Col> {item?.price} Rs</Col>
          </Row>
          <Row className={`${styles.rows}`}>
            <Col className={`${styles.cols}`}>Seller</Col>
            <Col> {item?.sellerId}</Col>
          </Row>
          <Row className={`${styles.rows}`}>
            <Col className={`${styles.cols}`}>Category</Col>
            <Col> {item?.category}</Col>
          </Row>
          <Row className={`${styles.rows}`}>
            <Col className={`${styles.cols}`}>Description</Col>
            <Col> {item?.description}</Col>
          </Row>
        </Container>
      </div>
      <div className={`${styles.btnContainer}`}>
        <button
          onClick={() => handleBuy(item._id)}
          className={`${styles.custom_button}`}
        >
          Buy Item
        </button>
        <button
          onClick={() => handleAddToCart(item._id)}
          className={`${styles.custom_button}`}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ItemsPage;
