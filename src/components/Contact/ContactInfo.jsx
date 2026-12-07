function InfoIcon({ type }) {
  const paths = {
    address: (
      <>
        <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    phone: (
      <path d="M5 3h3l2 4-2 1.5a12 12 0 0 0 5.5 5.5L15 12l4 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 5a2 2 0 0 1 2-2Z" />
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[type] ?? paths.email}
    </svg>
  )
}

export default function ContactInfo({
  eyebrow = 'BMW Experience Centre',
  title = 'We are here to help.',
  description = 'Whether you are ready to order or just beginning to explore, our team will make the process straightforward, transparent and enjoyable.',
  details = [],
  hours = [],
}) {
  return (
    <div className="contact-info-panel">
      <p className="contact-eyebrow">{eyebrow}</p>
      <h2 className="contact-info-title">{title}</h2>
      <p className="contact-info-description">{description}</p>

      <div className="contact-info-list">
        {details.map((detail) => (
          <div key={detail.label} className="contact-info-card">
            <span className="contact-info-icon">
              <InfoIcon type={detail.icon} />
            </span>
            <div>
              <p className="contact-info-label">{detail.label}</p>
              <p className="contact-info-value">{detail.value}</p>
              {detail.note && <p className="contact-info-note">{detail.note}</p>}
            </div>
          </div>
        ))}
      </div>

      <div className="contact-hours">
        <p className="contact-hours-title">Opening hours</p>
        <dl className="contact-hours-list">
          {hours.map((hour) => (
            <div key={hour.days} className="contact-hours-row">
              <dt>{hour.days}</dt>
              <dd>{hour.time}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
