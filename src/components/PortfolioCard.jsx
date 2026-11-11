import React from 'react';
import { ExternalLink } from 'lucide-react';

/**
 * Reusable portfolio card displaying thumbnail, bold project/company name, and website type label.
 */
export default function PortfolioCard({ project }) {
  const card = (
    <div
      className="card portfolio-card"
      style={{
        cursor: project.link ? 'pointer' : 'default',
      }}
    >
      {/* Thumbnail */}
      <div className="portfolio-card-media">
        <img
          src={project.image}
          alt={project.title}
          className="portfolio-card-img"
        />
        {project.link && (
          <div className="portfolio-card-link" title="Buka Website">
            <ExternalLink size={15} />
          </div>
        )}
      </div>

      {/* Content: Bold Web/Company Name & Website Type/Category */}
      <div className="portfolio-card-body">
        <h3 className="portfolio-card-title">{project.title}</h3>

        <div className="portfolio-card-meta">
          <span>{project.categoryLabel}</span>
        </div>
      </div>
    </div>
  );

  return project.link ? (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      style={{ textDecoration: 'none', display: 'block', height: '100%' }}
    >
      {card}
    </a>
  ) : (
    <div style={{ display: 'block', height: '100%' }}>
      {card}
    </div>
  );
}

