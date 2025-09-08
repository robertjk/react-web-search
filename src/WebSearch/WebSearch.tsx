import { useEffect, useState } from "react";

import { fetchResults } from "./fetchResults";
import type { SearchQuery, SearchResults as SearchResultsType } from "./types";
import SearchInput from "./SearchInput";
import SearchResults from "./SearchResults";

import "./WebSearch.css";

export default function WebSearch() {
  const [query, setSearchQuery] = useState<SearchQuery>("");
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
          setResults(newResults);
        }
      }
    }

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
      {results && <SearchResults results={results} />}
    </div>
  );
}
