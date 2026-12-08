import { renderToString } from "react-dom/server";
import Root from "./Root.jsx";

export const render = () => renderToString(<Root />);
