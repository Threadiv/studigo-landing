import ReactDOM from "react-dom";
import "./app/styles/index.css";
import App from "./app/App";

const rootElement = document.getElementById("root");
if (rootElement) {
  ReactDOM.render(<App />, rootElement);
}
