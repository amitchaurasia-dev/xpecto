import { useState } from "react";
import SectionHeader from "../common/SectionHeader";
import ProjectCard from "./ProjectCard";

const Portfolio = ({ projects }) => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...new Set(projects.map((item) => item.category))];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-5 bg-light">
      <div className="container py-4">
        <SectionHeader
          eyebrow="Featured Work"
          title="Recent Projects"
          subtitle="Filter through our modular web interfaces built with React and Bootstrap."
        />

        {/* Interactive Filter Tabs */}
        <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`btn filter-btn ${
                activeCategory === cat
                  ? "btn-gradient"
                  : "btn-outline-secondary bg-white text-dark border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="row g-4">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              category={project.category}
              description={project.description}
              image={project.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
