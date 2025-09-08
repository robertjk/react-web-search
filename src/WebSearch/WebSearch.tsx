import { useEffect, useState, useTransition } from "react";

import type { SearchQuery, SearchResults as SearchResultsType } from "./types";
import SearchInput from "./SearchInput";
import SearchResults from "./SearchResults";

import "./WebSearch.css";

interface WebSearchProps {
  fetchResults: (query: SearchQuery) => Promise<SearchResultsType>;
}

export default function WebSearch({ fetchResults }: WebSearchProps) {
  const [query, setSearchQuery] = useState<SearchQuery>("");
  const [isRequestPending, setIsRequestPending] = useState(false);
  const [results, setResults] = useState<SearchResultsType | undefined>(
    undefined
  );

  useEffect(() => {
    let isRequestFresh = true;

    async function fetchResultsWrapper() {
      if (query === "") {
        setResults(undefined);
        setIsRequestPending(false);
      } else {
        setIsRequestPending(true);
        const newResults = await fetchResults(query);
        if (isRequestFresh) {
          setIsRequestPending(false);
          setResults(newResults);
        }
      }
    }

    void fetchResultsWrapper();

    return () => {
      isRequestFresh = false;
    };
  }, [query, fetchResults]);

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
