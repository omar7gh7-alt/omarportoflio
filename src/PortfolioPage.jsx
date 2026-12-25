import React, { useState } from "react";

const PortfolioPage = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const projects = [
    {
      id: 1,
      title: "Social Media Web App",
      category: "React & APIs",
      description:
        "A full-featured social networking interface allowing users to browse posts, interact with feeds, and manage profiles seamlessly.",
      tech: ["React", "Material UI", "React Router", "Axios"],
      demoUrl: "https://bisque-river-dun.vercel.app",
      repoUrl: "https://github.com/omar7gh7-alt",
    },
    {
      id: 2,
      title: "Admin Dashboard",
      category: "UI & Layout",
      description:
        "Responsive analytics and management dashboard featuring interactive data charts, calendar scheduling, and clean dark/light UI.",
      tech: ["React", "Vite", "Material UI", "Nivo Charts"],
      demoUrl: "https://vite-app-sigma-tan.vercel.app",
      repoUrl: "https://github.com/omar7gh7-alt",
    },
    {
      id: 3,
      title: "Weather Forecast App",
      category: "React & APIs",
      description:
        "Real-time weather forecast web application displaying temperature, humidity, and localized conditions powered by live weather APIs.",
      tech: ["React", "Vite", "Axios", "OpenWeather API"],
      demoUrl: "https://weather-5n7cesh3h-omar65.vercel.app/",
      repoUrl: "https://github.com/omar7gh7-alt",
    },
    {
      id: 4,
      title: "Prayer Times Web App",
      category: "React & APIs",
      description:
        "A clean and responsive web application for tracking daily prayer times with clear schedules and modern UI.",
      tech: ["React", "Vite", "API", "CSS3"],
      demoUrl: "https://prayers-eight-teal.vercel.app/",
      repoUrl: "https://github.com/omar7gh7-alt",
    },
    {
      id: 5,
      title: "Task & To-Do Manager",
      category: "React Apps",
      description:
        "Interactive task management app with filtering, completion tracking, and persistent local storage to keep daily goals organized.",
      tech: ["React", "Material UI", "Context API", "Local Storage"],
      demoUrl: "https://todo-two-bice-40.vercel.app",
      repoUrl: "https://github.com/omar7gh7-alt",
    },
    {
      id: 6,
      title: "Modern Web Landing Template",
      category: "UI & Layout",
      description:
        "Clean and fully responsive multi-section web template designed with modern CSS layout techniques, smooth sections, and sharp typography.",
      tech: ["HTML5", "CSS3", "Responsive UI"],
      demoUrl: "https://templete3-seven.vercel.app/",
      repoUrl: "https://github.com/omar7gh7-alt",
    },
    {
      id: 7,
      title: "Creative Portfolio & Agency Layout",
      category: "UI & Layout",
      description:
        "Modern multi-section HTML & CSS template featuring responsive grids, smooth visual hierarchy, and clean component styling.",
      tech: ["HTML5", "CSS3", "Flexbox & Grid"],
      demoUrl: "https://templete2-green.vercel.app/",
      repoUrl: "https://github.com/omar7gh7-alt",
    },
  ];

  const categories = ["All", "React & APIs", "UI & Layout", "React Apps"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <>
      <style>{`
        .portfolio-section {
          background-color: #180D09;
          color: #DFD1C2;
          min-height: 100%;
          padding: 60px 8%;
          font-family: 'Inter', 'Segoe UI', sans-serif;
        }
        .portfolio-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .portfolio-header {
          margin-bottom: 45px;
        }
        .portfolio-subtitle {
          color: #CAA378;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          display: block;
          margin-bottom: 10px;
        }
        .portfolio-title {
          font-size: 2.3rem;
          margin: 0 0 14px 0;
          font-weight: 700;
          color: #DFD1C2;
        }
        .portfolio-desc {
          color: rgba(223, 209, 194, 0.82);
          max-width: 650px;
          line-height: 1.7;
          margin: 0 0 28px 0;
        }
        .portfolio-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .filter-btn {
          background-color: #28150D;
          color: #DFD1C2;
          border: 1px solid rgba(202, 163, 120, 0.3);
          padding: 9px 18px;
          border-radius: 4px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .filter-btn:hover {
          border-color: #CAA378;
          background-color: rgba(202, 163, 120, 0.12);
          color: #DFD1C2;
        }
        .filter-btn.active {
          background-color: #CAA378;
          border-color: #CAA378;
          color: #0C0805;
        }
        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
          gap: 24px;
        }
        .project-card {
          background-color: #28150D;
          border: 1px solid rgba(202, 163, 120, 0.25);
          border-radius: 14px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .project-card:hover {
          transform: translateY(-4px);
          border-color: #CAA378;
          box-shadow: 0 14px 30px rgba(12, 8, 5, 0.45);
        }
        .project-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }
        .project-category {
          color: #CAA378;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.8px;
        }
        .project-index {
          color: rgba(223, 209, 194, 0.55);
          font-weight: 700;
          font-size: 0.95rem;
        }
        .project-title {
          font-size: 1.25rem;
          margin: 0 0 10px 0;
          color: #DFD1C2;
        }
        .project-description {
          color: rgba(223, 209, 194, 0.8);
          font-size: 0.95rem;
          line-height: 1.65;
          margin: 0 0 20px 0;
        }
        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 22px;
        }
        .tech-tag {
          background-color: #180D09;
          color: #DFD1C2;
          border: 1px solid rgba(202, 163, 120, 0.25);
          padding: 5px 10px;
          border-radius: 6px;
          font-size: 0.78rem;
        }
        .project-footer {
          border-top: 1px solid rgba(202, 163, 120, 0.25);
          padding-top: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .project-link {
          color: #CAA378;
          text-decoration: none;
          font-weight: 700;
          font-size: 0.95rem;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s ease;
        }
        .project-link:hover {
          color: #DFD1C2;
        }
        .repo-link {
          color: rgba(223, 209, 194, 0.75);
          text-decoration: none;
          font-size: 0.88rem;
          font-weight: 600;
          transition: color 0.2s ease;
        }
        .repo-link:hover {
          color: #DFD1C2;
        }
        @media (max-width: 600px) {
          .portfolio-title {
            font-size: 1.85rem;
          }
          .project-card {
            padding: 20px;
          }
        }
      `}</style>

      <section className="portfolio-section" dir="ltr">
        <div className="portfolio-container">
          <div className="portfolio-header">
            <span className="portfolio-subtitle">MY WORK</span>
            <h1 className="portfolio-title">Selected Projects</h1>
            <p className="portfolio-desc">
              Here are live deployments and frontend projects I have built,
              focusing on clean structure, responsiveness, and practical user
              experience.
            </p>

            <div className="portfolio-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-btn ${activeFilter === category ? "active" : ""}`}
                  onClick={() => setActiveFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="portfolio-grid">
            {filteredProjects.map((project) => (
              <article className="project-card" key={project.id}>
                <div>
                  <div className="project-card-top">
                    <span className="project-category">{project.category}</span>
                    <span className="project-index">0{project.id}</span>
                  </div>

                  <h2 className="project-title">{project.title}</h2>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tech">
                    {project.tech.map((item, idx) => (
                      <span className="tech-tag" key={idx}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-footer">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    Live Preview ↗
                  </a>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-link"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PortfolioPage;
