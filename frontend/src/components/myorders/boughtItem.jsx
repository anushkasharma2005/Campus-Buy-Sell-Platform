import ItemCard from "./itemCard";

function BoughtOrders({ orders }) {
  const boughtOrders = orders.filter(order => order.status === "bought");

  return boughtOrders.length === 0 ? (
    <div>No Bought Orders</div>
  ) : (
    boughtOrders.map(order => <ItemCard info={order} key={order._id} />)
  );
}

export default BoughtOrders;
