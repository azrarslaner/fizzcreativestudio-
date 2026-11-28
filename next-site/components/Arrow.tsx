export function ArrowUR({ size = 14 }: { size?: number }) {
  return (
    <svg className="arr" width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
      <path d="M2 12 12 2M4 2h8v8" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
export function ArrowR({ size = 14 }: { size?: number }) {
  return (
    <svg className="arr" width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
      <path d="M1 7h12M8 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
