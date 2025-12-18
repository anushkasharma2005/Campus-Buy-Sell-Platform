import ItemCard from "./itemCard";

function SoldOrders({ orders }) {
  const soldOrders = orders.filter(order => order.status === "sold");

  return soldOrders.length === 0 ? (
    <div>No Sold Orders</div>
  ) : (
    soldOrders.map(order => <ItemCard info={order} key={order._id} />)
  );
}

export default SoldOrders;
