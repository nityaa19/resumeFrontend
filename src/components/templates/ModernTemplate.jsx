// ModernTemplate — Teal sidebar layout with photo slot
export default function ModernTemplate({ data }) {
  const experiences = data.experiences || [];
  const education = data.education || [];
  const skills = data.skills || [];
  const jobTitle = experiences[0]?.jobTitle || data.jobTitle || "Professional Title";

  return (
    <div
      className="resume-paper"
      style={{ fontFamily: "'Inter', sans-serif", color: "#1f2937", display: "flex", minHeight: "842px" }}
    >
      {/* ── Sidebar ── */}
      <div
        style={{
          width: "36%",
          backgroundColor: "#0f766e",
          color: "white",
          padding: "30px 20px",
          display: "flex",
          flexDirection: "column",
          gap: "22px",
          flexShrink: 0,
        }}
      >
        {/* Photo */}
        {data.photo && (
          <div style={{ display: "flex", justifyContent: "center" }}>
            <img
              src={data.photo}
              alt="Profile"
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid rgba(255,255,255,0.35)",
              }}
            />
          </div>
        )}

        {/* Name & Title */}
        <div>
          <h1 style={{ fontSize: "20px", margin: "0 0 5px 0", fontWeight: 800, letterSpacing: "-0.3px", lineHeight: 1.2 }}>
            {data.fullName || "Your Name"}
          </h1>
          <div style={{ fontSize: "13px", opacity: 0.85, fontWeight: 500 }}>{jobTitle}</div>
        </div>

        {/* Contact */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.2)", paddingTop: "16px" }}>
          <h2 style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", margin: "0 0 10px 0", opacity: 0.65, fontWeight: 600 }}>
            Contact
          </h2>
          {data.email && (
            <div style={{ fontSize: "12px", marginBottom: "7px", wordBreak: "break-all", opacity: 0.9 }}>{data.email}</div>
          )}
          {data.phone && (
            <div style={{ fontSize: "12px", marginBottom: "7px", opacity: 0.9 }}>{data.phone}</div>
          )}
          {data.address && (
            <div style={{ fontSize: "12px", marginBottom: "7px", opacity: 0.9 }}>{data.address}</div>
          )}
          {data.linkedIn && (
            <div style={{ fontSize: "12px", marginBottom: "7px", wordBreak: "break-all", opacity: 0.9 }}>{data.linkedIn}</div>
          )}
          {data.github && (
            <div style={{ fontSize: "12px", marginBottom: "7px", opacity: 0.9 }}>{data.github}</div>
          )}
          {data.portfolio && (
            <div style={{ fontSize: "12px", wordBreak: "break-all", opacity: 0.9 }}>{data.portfolio}</div>
          )}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.2)", paddingTop: "16px" }}>
            <h2 style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", margin: "0 0 10px 0", opacity: 0.65, fontWeight: 600 }}>
              Skills
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {skills.map((s, i) => (
                <span
                  key={i}
                  style={{
                    backgroundColor: "rgba(255,255,255,0.15)",
                    padding: "3px 9px",
                    borderRadius: "4px",
                    fontSize: "11px",
                    fontWeight: 500,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.2)", paddingTop: "16px" }}>
            <h2 style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", margin: "0 0 10px 0", opacity: 0.65, fontWeight: 600 }}>
              Education
            </h2>
            {education.map((edu, i) => (
              <div key={i} style={{ marginBottom: "12px" }}>
                <div style={{ fontSize: "13px", fontWeight: 700 }}>{edu.degree}</div>
                <div style={{ fontSize: "12px", opacity: 0.8, marginTop: "2px" }}>{edu.institution}</div>
                <div style={{ fontSize: "11px", opacity: 0.6, marginTop: "2px" }}>{edu.year}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Main Content ── */}
      <div style={{ flex: 1, padding: "30px 25px", overflow: "hidden" }}>
        {/* Profile Summary */}
        {data.summary && (
          <div style={{ marginBottom: "22px" }}>
            <h2
              style={{
                fontSize: "12px",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                color: "#0f766e",
                margin: "0 0 8px 0",
                borderBottom: "2px solid #0f766e",
                paddingBottom: "5px",
                fontWeight: 700,
              }}
            >
              Profile
            </h2>
            <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#374151", margin: 0 }}>{data.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <div style={{ marginBottom: "22px" }}>
            <h2
              style={{
                fontSize: "12px",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                color: "#0f766e",
                margin: "0 0 12px 0",
                borderBottom: "2px solid #0f766e",
                paddingBottom: "5px",
                fontWeight: 700,
              }}
            >
              Experience
            </h2>
            {experiences.map((exp, i) => (
              <div key={i} style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "3px" }}>
                  <h3 style={{ fontSize: "14px", margin: 0, fontWeight: 700, color: "#111827" }}>{exp.jobTitle}</h3>
                  <span style={{ fontSize: "11px", color: "#6b7280", fontWeight: 600, flexShrink: 0, marginLeft: "8px" }}>
                    {exp.startDate}{exp.endDate ? ` – ${exp.endDate}` : ""}
                  </span>
                </div>
                <div style={{ fontSize: "13px", color: "#0f766e", fontWeight: 600, marginBottom: "6px" }}>{exp.company}</div>
                {exp.description && (
                  <p style={{ fontSize: "12px", lineHeight: "1.65", color: "#4b5563", margin: 0 }}>{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
