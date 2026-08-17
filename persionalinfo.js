const button = document.getElementById("btn");
const result = document.getElementById("result");

button.addEventListener("click", async () => {
    const userId = document.getElementById("userId").value;

    try {
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/users/${userId}`
        );

        if (!response.ok) {
            throw new Error("User not found");
        }

        const user = await response.json();

        result.innerHTML = `
            <h2>${user.name}</h2>
            <p>Email: ${user.email}</p>
            <p>City: ${user.address.city}</p>
        `;

    } catch (error) {
        result.textContent = error.message;
    }
});