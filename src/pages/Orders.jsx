import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

function Orders() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        apiRequest("/orders/list").then((res) => {
            setOrders(res.orders || []);
        });
    }, []);

    return (
        <div>
            <h2>Orders</h2>

            {orders.length === 0 ? (
                <p>No orders</p>
            ) : (
                orders.map((o) => (
                    <div key={o.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>

                        <p><b>Order ID:</b> {o.id}</p>
                        <p><b>Status:</b> {o.status}</p>
                        <p><b>Total:</b> ₹{o.total_amount}</p>
                        <p><b>Date:</b> {new Date(o.order_date).toLocaleString()}</p>

                        <p><b>Meals:</b></p>
                        <ul>
                            {o.meals.map((m) => (
                                <li key={m.id}>
                                    {m.name} - ₹{m.price}
                                </li>
                            ))}
                        </ul>

                    </div>
                ))
            )}
        </div>
    );
}

export default Orders;