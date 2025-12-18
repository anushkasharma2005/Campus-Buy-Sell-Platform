import styles from "./MyOrders.module.css";
import TabsCustom from "./tabs";


const backendUrl = "http://localhost:5003";

function MyOrders() {
  return (
      <div className={`${styles.mainContainer}`}>
        <div className={`${styles.header}`}>
          <h1>Order History </h1>
        </div>
        <div className={`${styles.ordersContainer}`}>
          <TabsCustom/>
        </div>
      </div>
  );
}

export default MyOrders;
