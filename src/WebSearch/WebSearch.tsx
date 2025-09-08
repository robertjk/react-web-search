import { useEffect, useState, useTransition } from "react";

import { fetchResults } from "./fetchResults";
import type { SearchQuery, SearchResults as SearchResultsType } from "./types";
import SearchInput from "./SearchInput";
import SearchResults from "./SearchResults";

import "./WebSearch.css";

export default function WebSearch() {
  const [query, setSearchQuery] = useState<SearchQuery>("");
  const [isRequestPending, startRequestTransition] = useTransition();
  const [results, setResults] = useState<SearchResultsType | undefined>(
    undefined
  );

  useEffect(() => {
    let isRequestFresh = true;

    startRequestTransition(async () => {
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
      {isRequestPending && !results && <p>Getting results...</p>}
      {results && <SearchResults results={results} />}
    </div>
  );
}
