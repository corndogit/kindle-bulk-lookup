import { render } from "preact";

import "./style.css";
import { MainPage } from "./components/main-page.component";

export function App() {
  return <MainPage />;
}

render(<App />, document.getElementById("app"));
