import { useEffect, useState } from "react";

import { fetchResults } from "./fetchResults";
import type { SearchQuery, SearchResults as SearchResultsType } from "./types";
import SearchInput from "./SearchInput";
import SearchResults from "./SearchResults";

import "./WebSearch.css";

export default function WebSearch() {
  const [query, setSearchQuery] = useState<SearchQuery>("");
  const [isRequestPending, setIsRequestPending] = useState(false);
  const [results, setResults] = useState<SearchResultsType | undefined>(
    undefined
  );

  useEffect(() => {
    let fresh = true;

    async function runQuery() {
      if (query === "") {
        setResults(undefined);
      } else {
        setResults(undefined);
        const newResults = await fetchResults(query);
        if (fresh) {
          setIsRequestPending(false);
          setResults(newResults);
        }
      }
    }

    setIsRequestPending(true);
    void runQuery();

    return () => {
      fresh = false;
    };
  }, [query]);

  function handleQueryChange(newQuery: SearchQuery) {
    setSearchQuery(newQuery);
  }

  return (
    <div className="WebSearch">
      <SearchInput onChange={handleQueryChange} />
      {isRequestPending && <p>Getting results...</p>}
      {results && <SearchResults results={results} />}
    </div>
  );
}
