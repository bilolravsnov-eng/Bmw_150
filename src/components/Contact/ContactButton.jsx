export default function ContactButton({
  children,
  type = 'submit',
  isLoading = false,
  disabled = false,
  onClick,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`contact-button ${isLoading ? 'contact-button--loading' : ''}`}
      aria-busy={isLoading}
    >
      {isLoading ? (
        <>
          <span className="contact-spinner" aria-hidden="true" />
          Sending…
        </>
      ) : (
        children
      )}
    </button>
  )
}
