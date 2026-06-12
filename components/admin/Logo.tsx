import Image from 'next/image';

export default function Logo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '4px',
        padding: '2px 0',
      }}
    >
      <Image
        src="/images/logo.svg"
        alt="Papeterie Anglaise"
        width={140}
        height={50}
        className="admin-logo"
      />
      <span
        style={{
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: '11px',
          fontWeight: 400,
          color: 'var(--theme-elevation-450, #a1a1aa)',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          lineHeight: 1,
        }}
      >
        Administration
      </span>
    </div>
  );
}
