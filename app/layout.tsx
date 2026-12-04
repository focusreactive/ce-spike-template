export default function L({ children }: { children: React.ReactNode }) {
  return <html><body style={{ fontFamily: "system-ui", padding: 32 }}>{children}</body></html>;
}
