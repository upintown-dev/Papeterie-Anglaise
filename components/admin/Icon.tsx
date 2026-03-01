export default function Icon() {
  return (
    <div
      style={{
        width: '32px',
        height: '32px',
        borderRadius: '7px',
        background: '#343aed',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
          fontSize: '13px',
          fontWeight: 500,
          color: '#ffffff',
          letterSpacing: '-0.01em',
          lineHeight: 1,
          userSelect: 'none',
        }}
      >
        PA
      </span>
    </div>
  );
}
