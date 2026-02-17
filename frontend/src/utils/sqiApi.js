export async function computeSQI(data) {
    const res = await fetch("http://localhost:3000/compute-sqi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    return res.json();
}
