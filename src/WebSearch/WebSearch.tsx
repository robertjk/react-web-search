import { Suspense, useMemo, useState } from "react";

import type { SearchQuery, SearchResults as SearchResultsType } from "./types";
import SearchInput from "./SearchInput";
import SearchResults from "./SearchResults";

import "./WebSearch.css";

interface WebSearchProps {
  fetchResults: (query: SearchQuery) => Promise<SearchResultsType>;
}

export default function WebSearch({ fetchResults }: WebSearchProps) {
  const [query, setSearchQuery] = useState<SearchQuery>("");
  const resultsPromise = useMemo(
    () => (query ? fetchResults(query) : undefined),
    [query, fetchResults]
  );

  const showResults = query && resultsPromise;

  function handleQueryChange(newQuery: SearchQuery) {
    setSearchQuery(newQuery);
  }

  return (
    <div className="WebSearch">
      <SearchInput onChange={handleQueryChange} />
      {showResults && (
        <Suspense fallback={<p>Getting results...</p>}>
          <SearchResults resultsPromise={resultsPromise} />
        </Suspense>
      )}
    </div>
  );
}
