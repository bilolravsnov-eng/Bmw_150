export default function ContactInput({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  autoComplete,
  disabled = false,
  full = false,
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
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`contact-input ${error ? 'contact-input--error' : ''}`}
      />
      {error && (
        <p id={`${id}-error`} className="contact-error-text" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
