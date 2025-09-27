import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import "react-range-slider-input/dist/style.css";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./redux/Store.js";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <ToastContainer 
      position="top-center"
      stacked />
      <App />
    </PersistGate>
  </Provider>
);

AOS.init();
