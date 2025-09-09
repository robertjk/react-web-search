import { fetchResults } from "./api";
import WebSearch from "./WebSearch";

import "./App.css";

export default function App() {
  return (
    <>
      <h1>Search</h1>
      <WebSearch fetchResults={fetchResults} />
    </>
  );
}
