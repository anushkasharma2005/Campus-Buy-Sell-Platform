import ItemCard from "./itemCard";

function PendingOrders({ orders }) {
  const pendingOrders = orders.filter(order => order.status === "pending");

  return pendingOrders.length === 0 ? (
    <div>No Pending Orders</div>
  ) : (
    pendingOrders.map(order => <ItemCard info={order} key={order._id} />)
  );
}

export default PendingOrders;
