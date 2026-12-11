interface Props {
  tag?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  tag, title, highlight, subtitle, center = false,
}: Props) {
  return (
    <div className={`mb-14 ${center ? 'text-center' : ''}`}>
      {tag && (
        <div style={{ marginBottom: '18px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '4px 14px',
              borderRadius: '999px',
              fontSize: '0.6875rem',
              fontWeight: 700,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: 'var(--emerald)',
              background: 'rgba(23, 107, 82, 0.08)',
              border: '1px solid rgba(23, 107, 82, 0.22)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
          >
            <span
              style={{
                width: '5px', height: '5px',
                borderRadius: '50%',
                background: 'var(--emerald)',
                display: 'inline-block',
                flexShrink: 0,
                opacity: 0.8,
              }}
            />
            {tag}
          </span>
        </div>
      )}
      <h2
        style={{
          fontSize: 'clamp(1.75rem, 3.5vw, 3rem)',
          fontWeight: 700,
          letterSpacing: '-0.025em',
          lineHeight: 1.14,
          color: 'var(--deep-forest)',
          marginBottom: '1rem',
        }}
      >
        {title}
        {highlight && (
          <span
            style={{
              background: 'linear-gradient(135deg, #176B52 0%, #1e8a68 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {highlight}
          </span>
        )}
      </h2>
      {subtitle && (
        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '1rem',
            lineHeight: 1.7,
            maxWidth: '58ch',
            ...(center ? { marginLeft: 'auto', marginRight: 'auto' } : {}),
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
