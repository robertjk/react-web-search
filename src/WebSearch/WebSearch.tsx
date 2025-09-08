import { useEffect, useState, useTransition } from "react";

import { fetchResults } from "./fetchResults";
import type { SearchQuery, SearchResults as SearchResultsType } from "./types";
import SearchInput from "./SearchInput";
import SearchResults from "./SearchResults";

import "./WebSearch.css";

export default function WebSearch() {
  const [query, setSearchQuery] = useState<SearchQuery>("");
  const [isRequestPending, startTransition] = useTransition();
  const [results, setResults] = useState<SearchResultsType | undefined>(
    undefined
  );

  useEffect(() => {
    let isRequestFresh = true;

    startTransition(async () => {
      if (query === "") {
        setResults(undefined);
      } else {
        const newResults = await fetchResults(query);
        if (isRequestFresh) {
          setResults(newResults);
        }
      }
    });

    return () => {
      isRequestFresh = false;
    };
  }, [query]);

  function handleQueryChange(newQuery: SearchQuery) {
    setSearchQuery(newQuery);
  }

  return (
    <div className="WebSearch">
      <SearchInput onChange={handleQueryChange} />
      {isRequestPending ? (
        <p>Getting results...</p>
      ) : (
        results && <SearchResults results={results} />
      )}
    </div>
  );
}
