import type { SearchResults } from "../types";

interface SearchResultsProps {
  results: SearchResults;
}

export default function SearchResults({ results }: SearchResultsProps) {
  const resultsEmpty = results.length === 0;

  return resultsEmpty ? (
    <p>No results</p>
  ) : (
    <ul>
      {results.map((result) => (
        <li key={result}>{result}</li>
      ))}
    </ul>
  );
}
