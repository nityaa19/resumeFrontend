// ExecutiveTemplate — Bold navy header with gold accents
export default function ExecutiveTemplate({ data }) {
  const experiences = data.experiences || [];
  const education = data.education || [];
  const skills = data.skills || [];
  const jobTitle = experiences[0]?.jobTitle || data.jobTitle || "Executive Title";

  const NAVY = "#1e3a5f";
  const GOLD = "#c9a84c";

  return (
    <div
      className="resume-paper"
      style={{ fontFamily: "'Inter', sans-serif", color: "#1e293b", backgroundColor: "white", minHeight: "842px" }}
    >
      {/* ── Header ── */}
      <div style={{ backgroundColor: NAVY, color: "white", padding: "30px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: "26px", margin: "0 0 5px 0", fontWeight: 800, letterSpacing: "-0.3px", lineHeight: 1.15 }}>
              {data.fullName || "Your Name"}
            </h1>
            <div style={{ fontSize: "14px", color: GOLD, fontWeight: 600, marginBottom: "12px" }}>{jobTitle}</div>
            <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.7)", display: "flex", flexWrap: "wrap", gap: "16px" }}>
              {data.email && <span>{data.email}</span>}
              {data.phone && <span>{data.phone}</span>}
              {data.address && <span>{data.address}</span>}
              {data.linkedIn && <span>{data.linkedIn}</span>}
              {data.github && <span>{data.github}</span>}
            </div>
          </div>
          {data.photo && (
            <img
              src={data.photo}
              alt="Profile"
              style={{
                width: "85px",
                height: "85px",
                borderRadius: "50%",
                objectFit: "cover",
                border: `3px solid ${GOLD}`,
                flexShrink: 0,
              }}
            />
          )}
        </div>
        {/* Gold accent rule */}
        <div style={{ height: "2.5px", backgroundColor: GOLD, marginTop: "20px", borderRadius: "2px" }} />
      </div>

      {/* ── Body ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 250px", minHeight: "calc(842px - 120px)" }}>
        {/* Main Column */}
        <div style={{ padding: "28px 28px 28px 40px", borderRight: "1.5px solid #f1f5f9" }}>
          {/* Summary */}
          {data.summary && (
            <div style={{ marginBottom: "22px" }}>
              <h2
                style={{
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: NAVY,
                  margin: "0 0 6px 0",
                  fontWeight: 700,
                  borderBottom: `2px solid ${GOLD}`,
                  paddingBottom: "5px",
                  display: "inline-block",
                }}
              >
                Executive Summary
              </h2>
              <p style={{ fontSize: "13px", lineHeight: "1.75", color: "#334155", margin: "10px 0 0 0" }}>{data.summary}</p>
            </div>
          )}

          {/* Experience */}
          {experiences.length > 0 && (
            <div>
              <h2
                style={{
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: NAVY,
                  margin: "0 0 6px 0",
                  fontWeight: 700,
                  borderBottom: `2px solid ${GOLD}`,
                  paddingBottom: "5px",
                  display: "inline-block",
                }}
              >
                Professional Experience
              </h2>
              {experiences.map((exp, i) => (
                <div
                  key={i}
                  style={{
                    marginTop: "14px",
                    paddingLeft: "14px",
                    borderLeft: `3px solid ${GOLD}`,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <h3 style={{ fontSize: "14px", margin: 0, fontWeight: 700, color: NAVY }}>{exp.jobTitle}</h3>
                    <span style={{ fontSize: "11px", color: "#64748b", fontWeight: 600, flexShrink: 0, marginLeft: "8px" }}>
                      {exp.startDate}{exp.endDate ? ` – ${exp.endDate}` : ""}
                    </span>
                  </div>
                  <div style={{ fontSize: "12.5px", color: GOLD, fontWeight: 600, margin: "3px 0 7px" }}>{exp.company}</div>
                  {exp.description && (
                    <p style={{ fontSize: "12px", lineHeight: "1.65", color: "#4b5563", margin: 0 }}>{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ padding: "28px 28px 28px 24px", backgroundColor: "#f8fafc" }}>
          {/* Core Competencies */}
          {skills.length > 0 && (
            <div style={{ marginBottom: "22px" }}>
              <h2
                style={{
                  fontSize: "10.5px",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: NAVY,
                  margin: "0 0 8px 0",
                  fontWeight: 700,
                  borderBottom: `2px solid ${GOLD}`,
                  paddingBottom: "4px",
                }}
              >
                Core Competencies
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "10px" }}>
                {skills.map((s, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "5px", height: "5px", backgroundColor: GOLD, borderRadius: "50%", flexShrink: 0 }} />
                    <span style={{ fontSize: "12px", color: "#334155" }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div>
              <h2
                style={{
                  fontSize: "10.5px",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: NAVY,
                  margin: "0 0 8px 0",
                  fontWeight: 700,
                  borderBottom: `2px solid ${GOLD}`,
                  paddingBottom: "4px",
                }}
              >
                Education
              </h2>
              {education.map((edu, i) => (
                <div key={i} style={{ marginTop: "12px" }}>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>{edu.degree}</div>
                  <div style={{ fontSize: "12px", color: "#475569", marginTop: "3px" }}>{edu.institution}</div>
                  <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "3px" }}>{edu.year}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
