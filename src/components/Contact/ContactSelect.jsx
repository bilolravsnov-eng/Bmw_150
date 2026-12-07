export default function ContactSelect({
  id,
  name,
  label,
  value,
  onChange,
  options,
  error,
  placeholder = 'Select an option',
  required = false,
  disabled = false,
  full = false,
}) {
  const normalizedOptions = options.map((option) =>
    typeof option === 'string' ? { value: option, label: option } : option,
  )

  return (
    <div className={`contact-field ${full ? 'contact-field--full' : ''}`}>
      <label htmlFor={id} className="contact-label">
        {label}
        {required && (
          <span className="contact-required" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`contact-input contact-select ${error ? 'contact-input--error' : ''}`}
      >
        <option value="">{placeholder}</option>
        {normalizedOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} className="contact-error-text" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
