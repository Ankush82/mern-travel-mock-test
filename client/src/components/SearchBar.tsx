interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Search destinations..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search destinations"
      className="search-bar"
    />
  );
}
