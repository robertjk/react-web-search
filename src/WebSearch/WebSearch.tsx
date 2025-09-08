import { useState } from "react";

import type { SearchQuery, SearchResults as SearchResultsType } from "./types";
import SearchInput from "./SearchInput";
import SearchResults from "./SearchResults";

import "./WebSearch.css";

export default function WebSearch() {
  const [searchQuery, setSearchQuery] = useState<SearchQuery>("");
  const [results, setResults] = useState<SearchResultsType | undefined>(
    undefined
  );

  function handleSearchQueryChange(newQuery: SearchQuery) {
    setSearchQuery(newQuery);
  }

  return (
    <div className="WebSearch">
      <SearchInput onChange={handleSearchQueryChange} />
      {results && <SearchResults results={results} />}
    </div>
  );
}
