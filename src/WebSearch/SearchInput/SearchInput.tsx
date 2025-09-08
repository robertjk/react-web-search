import type { SearchQuery } from "../types";

import "./SearchInput.css";

interface SearchInputProps {
  onChange: (newQuery: SearchQuery) => void;
}

export default function SearchInput({ onChange }: SearchInputProps) {
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    onChange(event.target.value);
  }

  return <input type="text" onChange={handleChange} className="SearchInput" />;
}
