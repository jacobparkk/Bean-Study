"use client";

export default function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`card-wrapper ${className}`}>
      {children}
    </div>
  );
}
