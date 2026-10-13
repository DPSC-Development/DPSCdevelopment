import React from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { LinkedinIcon, GithubIcon, InstagramIcon } from './SocialIcons';

export default function AboutTeamSection({ onConsultClick }) {
  const teamMembers = [
    {
      name: 'ZAHWAN',
      tag: 'UI/UX & CONTENT STRATEGY',
      role: 'UI/UX DESIGNER & CREATIVE LEAD',
      bio: 'Merancang visual antarmuka presisi, alur pengalaman pengguna intuitif, dan memastikan pesan bisnis brand Anda tersampaikan dengan kuat.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
      skills: ['Figma Specialist', 'Wireframing', 'Design System'],
      socials: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
        instagram: 'https://instagram.com',
        email: 'mailto:zahwan@dpsc.dev',
      },
    },
    {
      name: 'HAFIZ',
      tag: 'FRONT-END & CREATIVE TECH',
      role: 'FRONT-END ENGINEER & TECH LEAD',
      bio: 'Menghidupkan desain visual menjadi web interaktif berkinerja tinggi. Spesialis React, Three.js, dan optimasi kecepatan rendering.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
      skills: ['React & Vite', 'Three.js 3D', 'Tailwind'],
      socials: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
        instagram: 'https://instagram.com',
        email: 'mailto:hafiz@dpsc.dev',
      },
    },
    {
      name: 'FATUR',
      tag: 'BACK-END & INFRASTRUCTURE',
      role: 'BACK-END & CLOUD ARCHITECT',
      bio: 'Menangani arsitektur data, keamanan form, integrasi API sistem, serta keandalan cloud hosting agar website Anda selalu stabil.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
      skills: ['Node.js API', 'Database', 'DevOps & Security'],
      socials: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
        instagram: 'https://instagram.com',
        email: 'mailto:fatur@dpsc.dev',
      },
    },
  ];

  return (
    <section id="tim" className="section-padding" style={{ backgroundColor: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span>FOUNDING TEAM</span>
          </div>
          <h2 className="section-title">
            ORANG DI BALIK LAYAR DPS'C
          </h2>
          <p className="section-description">
            Kolaborasi antara UI/UX Specialist, Front-End Engineer, dan Back-End Architect. Tanpa perantara, Anda langsung bicara dengan eksekutor.
          </p>
        </div>

        {/* 3 Team Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
            marginBottom: '3rem',
          }}
        >
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="card"
              style={{
                padding: '0',
                overflow: 'hidden',
                backgroundColor: 'var(--color-surface)',
                border: '1.5px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                {/* Photo Frame */}
                <div style={{ position: 'relative', height: '270px', overflow: 'hidden', backgroundColor: '#E2E5DC' }}>
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {/* Tag badge over photo */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      left: '12px',
                      backgroundColor: 'rgba(12, 20, 26, 0.92)',
                      color: '#FFFFFF',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      padding: '0.25rem 0.65rem',
                      borderRadius: 'var(--radius-xs)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {member.tag}
                  </div>
                </div>

                {/* Member Info */}
                <div style={{ padding: '1.75rem 1.5rem 1.25rem 1.5rem' }}>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--color-navy)', letterSpacing: '-0.02em', marginBottom: '0.35rem' }}>
                    {member.name}
                  </h3>
                  <div style={{ fontSize: '0.75rem', fontWeight: 750, color: 'var(--color-text-secondary)', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.03em' }}>
                    {member.role}
                  </div>

                  <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                    {member.bio}
                  </p>

                  {/* Skills tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {member.skills.map((s, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.55rem',
                          backgroundColor: 'var(--color-bg)',
                          border: '1px solid var(--color-border)',
                          borderRadius: 'var(--radius-xs)',
                          color: 'var(--color-navy)',
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Social Footer Bar */}
              <div
                style={{
                  padding: '1rem 1.5rem',
                  borderTop: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  CONNECT:
                </span>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-navy)' }}>
                    <LinkedinIcon size={16} />
                  </a>
                  <a href={member.socials.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-navy)' }}>
                    <GithubIcon size={16} />
                  </a>
                  <a href={member.socials.instagram} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-navy)' }}>
                    <InstagramIcon size={16} />
                  </a>
                  <a href={member.socials.email} style={{ color: 'var(--color-navy)' }}>
                    <Mail size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quote Banner underneath matching reference */}
        <div
          style={{
            backgroundColor: 'var(--color-surface)',
            border: '1.5px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            padding: '1.75rem 2rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', maxWidth: '720px' }}>
            <span style={{ fontFamily: 'serif', fontSize: '2.5rem', lineHeight: 0.8, color: 'var(--color-lime)', fontWeight: 800 }}>
              “
            </span>
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', fontWeight: 800, color: 'var(--color-navy)', letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
              KAMI PERCAYA SETIAP DETIK PEKERJAAN KAMI ADALAH INVESTASI UNTUK PERTUMBUHAN BISNIS ANDA.
            </p>
          </div>

          <button
            onClick={onConsultClick}
            className="btn btn-primary"
            style={{ padding: '0.75rem 1.5rem', fontSize: '0.85rem' }}
          >
            MULAI PROYEK BERSAMA KAMI
          </button>
        </div>
      </div>
    </section>
  );
}
