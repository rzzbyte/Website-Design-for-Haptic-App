
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Force light mode
document.documentElement.classList.remove('dark');
document.body.style.backgroundColor = '#ffffff';
document.body.style.color = '#000000';

createRoot(document.getElementById("root")!).render(<App />);
  