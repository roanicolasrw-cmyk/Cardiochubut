interface Props {
  animado?: boolean;
  className?: string;
}

/**
 * Elemento de firma visual: una línea de electrocardiograma que actúa
 * como divisor entre secciones. Refuerza el tema cardíaco sin recurrir
 * a un ícono genérico de corazón.
 */
export default function PulsoDivisor({ animado = false, className = "" }: Props) {
  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 600 40"
        preserveAspectRatio="none"
        className={`w-full h-6 ${animado ? "animar-pulso" : ""}`}
      >
        <path
          d="M0,20 L120,20 L145,20 L160,4 L178,36 L196,20 L230,20 L245,10 L260,30 L275,20 L600,20"
          fill="none"
          stroke="var(--color-alerta)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
