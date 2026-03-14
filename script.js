document.addEventListener('DOMContentLoaded', () => {
    const status = document.getElementById('status');
    const btn = document.getElementById('action-btn');

    status.innerText = "Container is running successfully! ✅";

    btn.addEventListener('click', () => {
        alert("Hello from your Dockerized Frontend!");
        console.log("Button clicked!");
    });
});
