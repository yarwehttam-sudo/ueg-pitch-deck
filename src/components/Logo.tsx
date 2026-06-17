interface LogoProps {
  size?: "sm" | "md" | "lg";
  light?: boolean;
}

export default function Logo({ size = "md", light = false }: LogoProps) {
  const color = light ? "#C0E8DA" : "#04342C";
  const sizes = {
    sm: { ueg: "1.5rem", name: "0.5rem", gap: "1px" },
    md: { ueg: "2.2rem", name: "0.6rem", gap: "2px" },
    lg: { ueg: "3rem", name: "0.7rem", gap: "3px" },
  };
  const s = sizes[size];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: s.gap, lineHeight: 1 }}>
      <div
        style={{
          fontSize: s.ueg,
          fontWeight: 700,
          color,
          letterSpacing: "-0.02em",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        UEG
      </div>
      <div
        style={{
          fontSize: s.name,
          fontWeight: 500,
          color,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        United Energy Group
      </div>
    </div>
  );
}
