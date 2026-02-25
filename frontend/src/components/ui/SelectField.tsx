import type { ReactNode } from "react";

type SelectOption = {
  value: string;
  label: string;
};

type SelectFieldProps = {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  error?: string;
  leadingIcon?: ReactNode;
};

export function SelectField({
  id,
  label,
  value,
  options,
  onChange,
  error,
  leadingIcon
}: SelectFieldProps) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input-shell">
        {leadingIcon ? <span className="input-icon">{leadingIcon}</span> : null}
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {error ? <span className="error-text">{error}</span> : null}
    </div>
  );
}
