import React from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";

import ItemCardSeller from "./itemsCardSeller";

const backendUrl = "http://localhost:5003";

function Seller() {
   const [items, setItems] = useState([]);
  useEffect(() => {
    const GetAllSoldItems = async () => {
      try {
        const token = Cookies.get("token");
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        const response = await axios.get(
          `${backendUrl}/api/seller/getAllItems`
        );

        if (response.status === 200) {
          setItems(response.data.items);
        }
      } catch (error) {
        console.log("Error ", error);
      }
    };

    GetAllSoldItems();
  }, []);

  return (
    <div>
      <h1>Pending Transactions</h1>
      <div>
        {items.map((item) => (
          <ItemCardSeller info={item}  key={item._id}/>
        ))}
      </div>
    </div>
  );
}
export default Seller;
