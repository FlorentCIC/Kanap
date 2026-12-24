// Configuration de l'API Kanap

const API_BASE_URL = ["localhost", "127.0.0.1"].includes(
  window.location.hostname,
)
  ? "http://localhost:3000"
  : "https://kanap-backend-c3dt.onrender.com";
