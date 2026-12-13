import Link from "next/link";

interface LicenseHeaderProps {
  category: string;
  title: string;
  version: string;
}

export default function LicenseHeader({
  category,
  title,
  version,
}: LicenseHeaderProps) {
  return (
    <header className="writing-header" style={{ padding: "0 var(--text-inset)" }}>
      <span className="writing-category">{category}</span>
      <h1 className="writing-title">{title}</h1>
      <p className="writing-desc">{version}</p>
    </header>
  );
}
