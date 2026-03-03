type GradientOverlayProps = {
  position?: 'left' | 'right';
  className?: string;
};

export function GradientOverlay({
  position = 'right',
  className = '',
}: GradientOverlayProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-y-0 h-full min-h-0 sm:min-h-[450px] md:min-h-[500px] w-[85%] sm:w-[70%] max-w-[600px] md:max-w-none ${className}`}
      style={{
        ...(position === 'right'
          ? {
              right: 0,
              left: 'auto',
              backgroundImage: `radial-gradient(circle min(350px, 85vw) at 100% 50%, oklch(from var(--color-primary) calc(l * 0.85) calc(c * 0.8) h / 0.2), oklch(from var(--color-primary) calc(l * 0.7) calc(c * 0.6) h / 0.1) 60%, transparent)`,
            }
          : {
              left: 0,
              right: 'auto',
              backgroundImage: `radial-gradient(circle min(350px, 85vw) at 0% 50%, oklch(from var(--color-primary) calc(l * 0.85) calc(c * 0.8) h / 0.2), oklch(from var(--color-primary) calc(l * 0.7) calc(c * 0.6) h / 0.1) 60%, transparent)`,
            }),
      }}
      aria-hidden
    />
  );
}
