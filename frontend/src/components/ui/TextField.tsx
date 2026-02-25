import type { ReactNode } from "react";

type TextFieldProps = {
  id: string;
  label: string;
  type?: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  error?: string;
  autoComplete?: string;
  leadingIcon?: ReactNode;
  trailingNode?: ReactNode;
  labelExtra?: ReactNode;
};

export function TextField({
  id,
  label,
  type = "text",
  value,
  placeholder,
  onChange,
  error,
  autoComplete,
  leadingIcon,
  trailingNode,
  labelExtra
}: TextFieldProps) {
  return (
    <div className="field">
      <div className="field-label-row">
        <label htmlFor={id}>{label}</label>
        {labelExtra ? <div className="field-label-extra">{labelExtra}</div> : null}
      </div>
      <div className="input-shell">
        {leadingIcon ? <span className="input-icon">{leadingIcon}</span> : null}
        <input
          id={id}
          type={type}
          value={value}
          autoComplete={autoComplete}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
        {trailingNode ? <div className="input-trailing">{trailingNode}</div> : null}
      </div>
      {error ? <span className="error-text">{error}</span> : null}
    </div>
  );
}
