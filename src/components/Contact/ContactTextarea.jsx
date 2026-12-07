export default function ContactTextarea({
  id,
  name,
  label,
  value,
  onChange,
  error,
  placeholder,
  required = false,
  disabled = false,
  rows = 5,
  full = true,
}) {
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
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`contact-input contact-textarea ${error ? 'contact-input--error' : ''}`}
      />
      {error && (
        <p id={`${id}-error`} className="contact-error-text" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
