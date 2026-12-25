import React from "react";
import { Link } from "react-router-dom";
import "./about.css";

const AboutPage = () => {
  const skills = [
    { name: "React & Vite", level: "90%" },
    { name: "JavaScript (ES6+)", level: "95%" },
    { name: "Material UI (MUI)", level: "88%" },
    { name: "HTML5 & CSS3 / Bootstrap", level: "95%" },
    { name: "REST APIs & Axios", level: "85%" },
    { name: "Git & GitHub", level: "85%" },
  ];

  const stats = [
    { number: "15+", label: "مشروع مكتمل" },
    { number: "2+", label: "سنوات خبرة وتعلم" },
    { number: "10+", label: "عملاء سعداء" },
  ];

  return (
    <section className="about-section" dir="ltr">
      <div className="about-container">
        <div className="about-hero about-hero--no-image">
          <div className="about-bio">
            <span className="section-subtitle">WHO I AM</span>
            <h1 className="section-title">
              Frontend Developer crafting modern & responsive web experiences.
            </h1>
            <p className="bio-text">
              Hi, I'm <strong>Omar</strong> — a passionate Frontend Web
              Developer based in Alexandria, Egypt. I specialize in turning
              complex ideas and designs into fast, interactive, and
              pixel-perfect web applications using <strong>React</strong> and
              modern JavaScript.
            </p>
            <p className="bio-text">
              Whether it's building sleek landing pages, dynamic dashboards, or
              localized web apps, my focus is always on clean code, smooth user
              experience (UX), and full responsiveness across all devices.
            </p>

            <div className="about-stats">
              {stats.map((stat, index) => (
                <div className="stat-box" key={index}>
                  <h3>{stat.number}</h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="about-actions">
              <Link to="/portfolio" className="btn-primary">
                View My Work
              </Link>
              <Link to="/contact" className="btn-outline">
                Contact Me
              </Link>
            </div>
          </div>
        </div>

        <div className="skills-section">
          <div className="skills-header">
            <span className="section-subtitle">MY TOOLKIT</span>
            <h2>Technical Skills</h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={index}>
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percent">{skill.level}</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: skill.level }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
