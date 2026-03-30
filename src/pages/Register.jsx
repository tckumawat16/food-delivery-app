import { useState } from "react";
import { apiRequest } from "../services/api";
import Input from "../components/Input";
import Select from "../components/Select";
import Button from "../components/Button";

function Register({ switchToLogin }) {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");
    const [error, setError] = useState("");

    const roleOptions = [
        { value: "Restaurant Owner", label: "Restaurant Owner" },
        { value: "Customer", label: "Customer" },
    ];

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        if (!email || !password || !role || !name) {
            setError("All fields are required");
            return;
        }

        try {
            await apiRequest("/auth/register", {
                method: "POST",
                body: JSON.stringify({
                    name,
                    email,
                    password,
                    role,
                }),
            });

            alert("Registered successfully! Please login.");
            switchToLogin();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h2>Register</h2>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={handleRegister}>
                <Input
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <Input
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <Input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <Select
                    options={roleOptions}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                />

                <Button type="submit">Register</Button>
            </form>

            <p>
                Already have an account?{" "}
                <button onClick={switchToLogin}>Login</button>
            </p>
        </div>
    );
}

export default Register;