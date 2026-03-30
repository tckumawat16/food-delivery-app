import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Select from "../components/Select";


function Restaurants() {
    const [restaurants, setRestaurants] = useState([]);
    const [owners, setOwners] = useState([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [ownerId, setOwnerId] = useState("");
    const [error, setError] = useState("");
    const { role } = useAuth();

    // ✅ Fetch restaurants
    const fetchRestaurants = async () => {
        try {
            const res = await apiRequest("/restaurants/list");
            setRestaurants(res.restaurants || []);
            setOwners(res.owners || []);
        } catch (err) {
            setError(err.message);
        }
    };
    const ownerOptions = owners.map((o) => ({
        value: o.id,
        label: o.name,
    }));
    useEffect(() => {
        fetchRestaurants();
    }, []);

    // ✅ Create restaurant
    const handleCreate = async (e) => {
        e.preventDefault();
        setError("");

        if (name.length < 6) {
            setError("Name must be at least 6 characters");
            return;
        }

        if (description.length < 6) {
            setError("Description must be at least 6 characters");
            return;
        }
        if (role === "Admin" && !ownerId) {
            setError("Please select an owner");
            return;
        }

        const payload = {
            name,
            description,
            owner_id: ownerId ? Number(ownerId) : null,
        };

        try {
            await apiRequest("/restaurants/create", {
                method: "POST",
                body: JSON.stringify(payload),
            });

            // reset
            setName("");
            setDescription("");
            setOwnerId("");

            fetchRestaurants();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h2>Restaurants</h2>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {/* Create Form */}
            {(role === "Admin" || role === "Restaurant Owner") && (
                <>
                    <h3>Create Restaurant</h3>
                    <form onSubmit={handleCreate}>
                        <input
                            placeholder="Name (min 6 chars)"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <input
                            placeholder="Description (min 6 chars)"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />

                        {role === "Admin" && (
                            <>
                                <label>Select Owner:</label>
                                <Select
                                    options={ownerOptions}
                                    value={ownerId}
                                    onChange={(val) => setOwnerId(val)}
                                />
                            </>
                        )}

                        <button type="submit">Create</button>
                    </form>
                </>)}

            <hr />

            {/* List */}
            {restaurants.length !== 0 && <p>Total Restaurants: {restaurants.length}</p>}
            {restaurants.length === 0 ? (
                <p>No restaurants found</p>
            ) : (
                restaurants.map((r) => (
                    <div key={r.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
                        <p><b>ID:</b> {r.id}</p>
                        <p><b>Created At:</b> {new Date(r.created_date).toLocaleString()}</p>
                        <p><b>Name:</b> {r.name}</p>
                        <p><b>Description:</b> {r.description}</p>
                        <p><b>Owner ID:</b> {r.owner_id}</p>
                        <p><b>Meals Count:</b> {r.meals_count}</p>
                        <p><b>Orders Count:</b> {r.orders_count}</p>
                        <p><b>Active:</b> {r.is_active ? "Yes" : "No"}</p>
                    </div>
                ))
            )}
        </div>
    )
};

export default Restaurants;