import Nav from "react-bootstrap/Nav";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import ItemCard from "./itemCard";
import styles from "./tabs.module.css";
import axios from "axios";
import Cookies from "js-cookie";

const backendUrl = "http://localhost:5003";

function TabsCustom() {
  const [key, setKey] = useState("bought");
  const [orders, setorders] = useState([]);

  useEffect(() => {
    const fetchorders = async () => {
      try {
        console.log("Key:", key);
        console.log("I am here");

        setorders([]); // Clear the orders array

        const token = Cookies.get("token");
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        let url = "";
        if (key === "bought") {
          url = `${backendUrl}/api/orders/getSuccessfulorders`;
        } else if (key === "pending") {
          // Fix case sensitivity issue
          url = `${backendUrl}/api/orders/getPendingorders`;
        } else {
          url = `${backendUrl}/api/orders/getSoldItems`;
        }

        const response = await axios.get(url);
        setorders(
          Array.isArray(response.data.orders) ? response.data.orders : []
        );

        console.log("Orders:", response.data.orders);
      } catch (error) {
        console.error("There was an error fetching the orders!", error);
      }
    };

    fetchorders(); // Call the function inside useEffect
  }, [key]); // Runs when 'key' changes

  return (
    <Tabs
      id="controlled-tab-example"
      activeKey={key}
      onSelect={(k) => setKey(k)}
      className={`${styles.tabContainer} mb-3`}
    >
      <Tab eventKey="bought" title="Successfully Bought">
        {orders.length === 0 ? (
          <div>
            {" "}
            <h1>You have no orders</h1>{" "}
          </div>
        ) : (
          orders.map((order) => (
            <div key={order._id} className={`${styles.orderContainer}`}>
              <div className={`${styles.orderDetails}`}>
                <ItemCard info={order} />
              </div>
            </div>
          ))
        )}
      </Tab>
      <Tab eventKey="pending" title="Pending Orders">
        {orders.length === 0 ? (
          <div>
            {" "}
            <h1>You have no orders</h1>{" "}
          </div>
        ) : (
          orders.map((order) => (
            <div key={order._id} className={`${styles.orderContainer}`}>
              <div className={`${styles.orderDetails}`}>
                <ItemCard info={order} />
              </div>
            </div>
          ))
        )}
      </Tab>
      <Tab eventKey="sold" title="Sold">
        {orders.length === 0 ? (
          <div>
            {" "}
            <h1>You have no orders </h1>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order._id} className={`${styles.orderContainer}`}>
              <div className={`${styles.orderDetails}`}>
                <ItemCard info={order} />
              </div>
            </div>
          ))
        )}
      </Tab>
    </Tabs>
  );
}

export default TabsCustom;
