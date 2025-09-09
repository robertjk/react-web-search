import { use } from "react";

import type { SearchResults } from "../types";

import "./SearchResults.css";

interface SearchResultsProps {
  resultsPromise: Promise<SearchResults>;
}

export default function SearchResults({ resultsPromise }: SearchResultsProps) {
  const results = use(resultsPromise);
  const resultsEmpty = results.length === 0;

  return resultsEmpty ? (
    <p>No results</p>
  ) : (
    <ul className="SearchResults">
      {results.map((result) => (
        <li key={result}>{result}</li>
      ))}
    </ul>
  );
}
