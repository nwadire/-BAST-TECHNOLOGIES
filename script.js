// Redirect to home page (replace with your actual home URL)
window.location.href = "/";
import { useNavigate } from "react-router-dom";

function HomeButton() {
  const navigate = useNavigate();
  return (
    <button onClick={() => navigate("/")}>Go Home</button>
  );
}
webView.loadUrl("https://yourhomepage.com");

