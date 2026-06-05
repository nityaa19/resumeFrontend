// MinimalistTemplate — Ultra-clean single column with generous white space
export default function MinimalistTemplate({ data }) {
  const experiences = data.experiences || [];
  const education = data.education || [];
  const skills = data.skills || [];
  const jobTitle = experiences[0]?.jobTitle || data.jobTitle || "Professional Title";

  const sectionLabel = {
    fontSize: "9.5px",
    textTransform: "uppercase",
    letterSpacing: "2.5px",
    color: "#94a3b8",
    margin: "0 0 10px 0",
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
  };

  const divider = {
    border: "none",
    borderTop: "1px solid #f1f5f9",
    margin: "0 0 14px 0",
  };

  return (
    <div
      className="resume-paper"
      style={{
        fontFamily: "'Inter', sans-serif",
        color: "#1e293b",
        backgroundColor: "white",
        padding: "45px 42px",
        minHeight: "842px",
      }}
    >
      {/* ── Header ── */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 style={{ fontSize: "28px", margin: "0 0 4px 0", fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px", lineHeight: 1.1 }}>
              {data.fullName || "Your Name"}
            </h1>
            <div style={{ fontSize: "14px", color: "#64748b", fontWeight: 500, marginBottom: "12px" }}>{jobTitle}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", fontSize: "11.5px", color: "#64748b" }}>
              {data.email && <span>{data.email}</span>}
              {data.phone && <span>{data.phone}</span>}
              {data.address && <span>{data.address}</span>}
              {data.linkedIn && <span>{data.linkedIn}</span>}
              {data.github && <span>{data.github}</span>}
              {data.portfolio && <span>{data.portfolio}</span>}
            </div>
          </div>
          {data.photo && (
            <img
              src={data.photo}
              alt="Profile"
              style={{ width: "68px", height: "68px", borderRadius: "8px", objectFit: "cover", border: "1px solid #e2e8f0", flexShrink: 0 }}
            />
          )}
        </div>
        <div style={{ height: "2px", backgroundColor: "#0f172a", marginTop: "20px", borderRadius: "1px" }} />
      </div>

      {/* ── Summary ── */}
      {data.summary && (
        <div style={{ marginBottom: "24px" }}>
          <h2 style={sectionLabel}>Profile</h2>
          <hr style={divider} />
          <p style={{ fontSize: "13px", lineHeight: "1.8", margin: 0, color: "#334155" }}>{data.summary}</p>
        </div>
      )}

      {/* ── Experience ── */}
      {experiences.length > 0 && (
        <div style={{ marginBottom: "24px" }}>
          <h2 style={sectionLabel}>Experience</h2>
          <hr style={divider} />
          {experiences.map((exp, i) => (
            <div key={i} style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "2px" }}>
                <strong style={{ fontSize: "13.5px", color: "#0f172a", fontWeight: 700 }}>{exp.jobTitle}</strong>
                <span style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600, flexShrink: 0, marginLeft: "8px" }}>
                  {exp.startDate}{exp.endDate ? ` – ${exp.endDate}` : ""}
                </span>
              </div>
              <div style={{ fontSize: "12.5px", color: "#64748b", marginBottom: "7px" }}>{exp.company}</div>
              {exp.description && (
                <p style={{ fontSize: "12px", lineHeight: "1.7", color: "#475569", margin: 0 }}>{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ── Education ── */}
      {education.length > 0 && (
        <div style={{ marginBottom: "24px" }}>
          <h2 style={sectionLabel}>Education</h2>
          <hr style={divider} />
          {education.map((edu, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "12px" }}>
              <div>
                <div style={{ fontSize: "13.5px", fontWeight: 700, color: "#0f172a" }}>{edu.degree}</div>
                <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>{edu.institution}</div>
              </div>
              <span style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600, flexShrink: 0, marginLeft: "8px" }}>{edu.year}</span>
            </div>
          ))}
        </div>
      )}

      {/* ── Skills ── */}
      {skills.length > 0 && (
        <div style={{ marginBottom: "24px" }}>
          <h2 style={sectionLabel}>Skills</h2>
          <hr style={divider} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
            {skills.map((s, i) => (
              <span
                key={i}
                style={{
                  fontSize: "11.5px",
                  color: "#475569",
                  backgroundColor: "#f8fafc",
                  padding: "4px 11px",
                  borderRadius: "4px",
                  border: "1px solid #e2e8f0",
                  fontWeight: 500,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
