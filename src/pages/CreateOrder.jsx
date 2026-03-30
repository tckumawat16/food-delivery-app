import { useState } from "react";
import { apiRequest } from "../services/api";

function CreateOrder() {
    const [restaurantId, setRestaurantId] = useState("");
    const [mealId, setMealId] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [tipAmount, setTipAmount] = useState("");
    const [couponCode, setCouponCode] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // ✅ Basic validation
        if (!restaurantId || !mealId) {
            setError("Restaurant ID and Meal ID are required");
            return;
        }

        if (Number(quantity) <= 0) {
            setError("Quantity must be greater than 0");
            return;
        }

        const payload = {
            restaurant_id: Number(restaurantId),
            items: [
                {
                    meal_id: Number(mealId),
                    quantity: Number(quantity),
                },
            ],
            tip_amount: tipAmount ? Number(tipAmount) : 0,
            coupon_code: couponCode || null,
        };

        try {
            setLoading(true);

            const res = await apiRequest("/orders/create", {
                method: "POST",
                body: JSON.stringify(payload),
            });

            console.log("Created:", res);

            alert("Order created successfully!");

            // reset form
            setRestaurantId("");
            setMealId("");
            setQuantity(1);
            setTipAmount("");
            setCouponCode("");

        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ marginBottom: 20 }}>
            <h2>Create Order</h2>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Restaurant ID"
                    value={restaurantId}
                    onChange={(e) => setRestaurantId(e.target.value)}
                />

                <input
                    placeholder="Meal ID"
                    value={mealId}
                    onChange={(e) => setMealId(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                />

                <input
                    placeholder="Tip Amount"
                    value={tipAmount}
                    onChange={(e) => setTipAmount(e.target.value)}
                />

                <input
                    placeholder="Coupon Code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Creating..." : "Create Order"}
                </button>
            </form>
        </div>
    );
}

export default CreateOrder;