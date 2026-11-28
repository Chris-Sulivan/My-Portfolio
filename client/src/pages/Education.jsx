import { useEffect, useState } from "react";
import { getQualifications } from "../services/api";

// Existing education information
const localQualifications = [
  {
    id: "centennial-college",
    date: "2025 — Present",
    degree: "Software Engineering Technology – Artificial Intelligence",
    institution: "Centennial College, Toronto, Ontario",
    status: "Advanced Diploma — In Progress",
  },

  {
    id: "laval-high-school",
    date: "2020 — 2024",
    degree: "GCE Ordinary Level (O-Level) and Advanced Level (A-Level)",
    institution: "Laval Bilingual High School, Douala, Cameroon",
    status: "Completed",
  },
];

export default function Education() {
  const [databaseQualifications, setDatabaseQualifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchQualifications = async () => {
      try {
        const response = await getQualifications();

        const formattedQualifications = response.data.map((item) => ({
          id: item._id,
          date: [item.startDate, item.endDate].filter(Boolean).join(" — ") || "Dates not specified",
          degree: item.qualification,
          institution: [item.institution, item.fieldOfStudy].filter(Boolean).join(" · "),
          status: item.description || (item.endDate?.toLowerCase() === "present" ? "In progress" : ""),
        }));

        setDatabaseQualifications(formattedQualifications);
      } catch (error) {
        console.error("Error loading qualifications:", error);
        setError("Unable to load database qualifications.");
      } finally {
        setLoading(false);
      }
    };

    fetchQualifications();
  }, []);

  // Combine existing education with MongoDB qualifications
  const qualifications = [
    ...localQualifications,
    ...databaseQualifications,
  ];

  return (
    <section className="section">
      <div className="gutter-heading">
        <span className="gutter-heading__num">03</span>
        <h2 className="gutter-heading__title">Education</h2>
      </div>

      {loading && <p>Loading qualifications...</p>}

      {error && <p className="comment-line">{error}</p>}

      <div className="timeline">
        {qualifications.map((item) => (
          <div className="timeline__item" key={item.id}>
            <p className="timeline__date">{item.date}</p>

            <h3 style={{ margin: "0.2rem 0" }}>
              {item.degree}
            </h3>

            <p
              style={{
                color: "var(--text-dim)",
                margin: "0 0 0.25rem 0",
              }}
            >
              {item.institution}
            </p>

            <p className="comment-line">
              {item.status}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
