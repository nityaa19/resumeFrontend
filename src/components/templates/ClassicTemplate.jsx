// ClassicTemplate — Elegant two-column with serif-inspired styling
export default function ClassicTemplate({ data }) {
  const experiences = data.experiences || [];
  const education = data.education || [];
  const skills = data.skills || [];
  const jobTitle = experiences[0]?.jobTitle || data.jobTitle || "Professional Title";

  const sectionHeading = {
    fontSize: "11px",
    textTransform: "uppercase",
    letterSpacing: "2px",
    color: "#0f172a",
    margin: "0 0 8px 0",
    borderBottom: "1.5px solid #cbd5e1",
    paddingBottom: "5px",
    fontWeight: 700,
  };

  return (
    <div
      className="resume-paper"
      style={{ fontFamily: "'Georgia', 'Times New Roman', serif", color: "#1e293b", backgroundColor: "white", minHeight: "842px" }}
    >
      {/* ── Header ── */}
      <div
        style={{
          textAlign: "center",
          borderTop: "4px solid #0f172a",
          borderBottom: "1.5px solid #cbd5e1",
          padding: "28px 40px 22px",
          marginBottom: "0",
        }}
      >
        {data.photo && (
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "12px" }}>
            <img
              src={data.photo}
              alt="Profile"
              style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", border: "2px solid #cbd5e1" }}
            />
          </div>
        )}
        <h1 style={{ fontSize: "26px", margin: "0 0 5px 0", fontWeight: 700, letterSpacing: "0.5px", color: "#0f172a" }}>
          {data.fullName || "Your Name"}
        </h1>
        <div style={{ fontSize: "14px", color: "#475569", fontStyle: "italic", marginBottom: "10px" }}>{jobTitle}</div>
        <div style={{ fontSize: "11.5px", color: "#64748b", display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "18px" }}>
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.address && <span>{data.address}</span>}
          {data.linkedIn && <span>{data.linkedIn}</span>}
          {data.github && <span>{data.github}</span>}
        </div>
      </div>

      {/* ── Two-column body ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 240px", gap: "0", minHeight: "calc(842px - 130px)" }}>
        {/* Main Column */}
        <div style={{ padding: "24px 28px 24px 40px", borderRight: "1px solid #e2e8f0" }}>
          {/* Summary */}
          {data.summary && (
            <div style={{ marginBottom: "20px" }}>
              <h2 style={sectionHeading}>Summary</h2>
              <p style={{ fontSize: "12.5px", lineHeight: "1.75", margin: 0, color: "#334155" }}>{data.summary}</p>
            </div>
          )}

          {/* Experience */}
          {experiences.length > 0 && (
            <div>
              <h2 style={sectionHeading}>Experience</h2>
              {experiences.map((exp, i) => (
                <div key={i} style={{ marginBottom: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <h3 style={{ fontSize: "14px", margin: 0, fontWeight: 700, color: "#0f172a" }}>{exp.jobTitle}</h3>
                    <span style={{ fontSize: "11.5px", color: "#64748b", fontStyle: "italic", flexShrink: 0, marginLeft: "8px" }}>
                      {exp.startDate}{exp.endDate ? ` – ${exp.endDate}` : ""}
                    </span>
                  </div>
                  <div style={{ fontSize: "12.5px", color: "#475569", fontStyle: "italic", margin: "3px 0 7px" }}>{exp.company}</div>
                  {exp.description && (
                    <p style={{ fontSize: "12px", lineHeight: "1.65", color: "#334155", margin: 0 }}>{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ padding: "24px 28px 24px 24px", backgroundColor: "#f8fafc" }}>
          {/* Skills */}
          {skills.length > 0 && (
            <div style={{ marginBottom: "22px" }}>
              <h2 style={sectionHeading}>Skills</h2>
              <ul style={{ margin: "8px 0 0 0", paddingLeft: "14px", listStyle: "disc" }}>
                {skills.map((s, i) => (
                  <li key={i} style={{ fontSize: "12px", color: "#334155", marginBottom: "5px", lineHeight: 1.4 }}>{s}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div>
              <h2 style={sectionHeading}>Education</h2>
              {education.map((edu, i) => (
                <div key={i} style={{ marginBottom: "14px", marginTop: "8px" }}>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>{edu.degree}</div>
                  <div style={{ fontSize: "12px", color: "#475569", marginTop: "3px", fontStyle: "italic" }}>{edu.institution}</div>
                  <div style={{ fontSize: "11px", color: "#64748b", marginTop: "3px" }}>{edu.year}</div>
                </div>
              ))}
            </div>
          )}

          {/* Additional contact */}
          {(data.portfolio || data.github) && (
            <div style={{ marginTop: "22px" }}>
              <h2 style={sectionHeading}>Links</h2>
              {data.github && <div style={{ fontSize: "11.5px", color: "#334155", marginTop: "6px", wordBreak: "break-all" }}>{data.github}</div>}
              {data.portfolio && <div style={{ fontSize: "11.5px", color: "#334155", marginTop: "4px", wordBreak: "break-all" }}>{data.portfolio}</div>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
