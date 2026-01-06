import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/Router";
import  "./style.css";
// Bootstrap CSS + JS
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <React.StrictMode>
    <App/>
    </React.StrictMode>
)