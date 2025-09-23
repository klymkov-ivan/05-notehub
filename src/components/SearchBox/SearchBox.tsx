// src/components/SearchBox/SearchBox.tsx
import { useEffect, useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import css from "./SearchBox.module.css";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function SearchBox({ value, onChange }: Props) {
  const [text, setText] = useState(value);

  useEffect(() => {
    setText(value);
  }, [value]);

  const notifyParent = useDebouncedCallback((v: string) => onChange(v), 300);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const v = event.target.value;
    setText(v);
    notifyParent(v);
  }

  return (
    <input
      className={css.input}
      type="text"
      value={text}
      onChange={handleChange}
      placeholder="Search notes…"
      aria-label="Search notes"
    />
  );
}
