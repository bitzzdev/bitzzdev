import Link from "next/link";

export default function LicenseReturnLink() {
  return (
    <p
      className="am-section-link"
      style={{
        textAlign: "center",
        padding: "0 var(--text-inset)",
        margin: "0",
        marginBottom: "var(--side-pad)",
      }}
    >
      <Link href="/">Return to homepage &rarr;</Link>
    </p>
  );
}
