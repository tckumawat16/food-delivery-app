import { useAuth } from "../context/AuthContext";

const BASE_URL = "http://localhost:8000";

export async function apiRequest(url, options = {}) {
    const token = localStorage.getItem("token");

    const res = await fetch(`${BASE_URL}${url}`, {
        headers: {
            "Content-Type": "application/json",
            Authorization: token,
            ...(options.headers || {}),
        },
        ...options,
    });

    const data = await res.json();

    // 🔴 Handle token expiry
    if (
        data?.detail &&
        typeof data.detail === "string" &&
        data.detail.toLowerCase().includes("token expired")
    ) {
        // show message first
        alert("Session expired. Redirecting to login...");

        // wait 2-3 sec then logout
        setTimeout(() => {
            localStorage.removeItem("token");
            localStorage.removeItem("role");

            window.location.href = "/"; // reload app
        }, 2500);

        throw new Error("Token expired");
    }

    if (!res.ok) {
        throw new Error(data?.detail || "API Error");
    }

    return data;
}