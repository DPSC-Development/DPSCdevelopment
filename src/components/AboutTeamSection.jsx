import React from 'react';
import { Mail } from 'lucide-react';
import { LinkedinIcon, InstagramIcon } from './SocialIcons';
import { TEAM_MEMBERS } from '../data/contentData';
import Reveal from './Reveal';

export default function AboutTeamSection({ onConsultClick }) {
  const getSocialLinks = (member) => [
    {
      key: 'linkedin',
      url: member.socials?.linkedin,
      label: `LinkedIn ${member.name}`,
      icon: <LinkedinIcon size={16} />,
      external: true,
    },
    {
      key: 'instagram',
      url: member.socials?.instagram,
      label: `Instagram ${member.name}`,
      icon: <InstagramIcon size={16} />,
      external: true,
    },
    {
      key: 'email',
      url: member.socials?.email,
      label: `Email ${member.name}`,
      icon: <Mail size={16} />,
      external: false,
    },
  ].filter((item) => Boolean(item.url));

  return (
    <section id="tim" className="section-padding" style={{ backgroundColor: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="container">
        {/* Section Header */}
        <Reveal>
          <div className="section-header">
            <div className="section-tag">
              <span>FOUNDING TEAM</span>
            </div>
            <h2 className="section-title">
              ORANG DI BALIK LAYAR DPS'C
            </h2>
            <p className="section-description">
              Kolaborasi antara Project Manager, UI/UX Specialist, Front-End Engineer, dan Back-End Architect. Tanpa perantara, Anda langsung bicara dengan eksekutor.
            </p>
          </div>
        </Reveal>

        {/* 4 Team Cards */}
          <div
            className="team-grid"
            style={{
              display: 'grid',
              gap: '1.5rem',
              marginBottom: '3rem',
            }}
          >
            {TEAM_MEMBERS.map((member, idx) => {
              const socialLinks = getSocialLinks(member);

              return (
                <Reveal key={member.name} delay={idx * 85} style={{ height: '100%' }}>
                  <div
                    className="card"
                    style={{
                      height: '100%',
                      padding: '0',
                      overflow: 'hidden',
                      backgroundColor: 'var(--color-surface)',
                      border: '1.5px solid var(--color-border)',
                      borderRadius: 'var(--radius-md)',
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
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: member.imagePosition || 'top center',
                        }}
                      />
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
                    <div style={{ padding: '1.65rem 1.4rem 1.5rem 1.4rem' }}>
                      <h3 style={{ fontSize: '1.3rem', color: 'var(--color-navy)', letterSpacing: '-0.02em', marginBottom: '0.35rem' }}>
                        {member.name}
                      </h3>
                      <div style={{ fontSize: '0.75rem', fontWeight: 750, color: 'var(--color-text-secondary)', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.03em' }}>
                        {member.role}
                      </div>

                      <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '0' }}>
                        {member.bio}
                      </p>
                    </div>
                  </div>

                  {/* Social Footer Bar: LinkedIn, Instagram, Email */}
                  <div
                    style={{
                      padding: '1rem 1.4rem',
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
                      {socialLinks.map((social) => (
                        <a
                          key={social.key}
                          href={social.url}
                          target={social.external ? '_blank' : undefined}
                          rel={social.external ? 'noopener noreferrer' : undefined}
                          aria-label={social.label}
                          title={social.label}
                          style={{ color: 'var(--color-navy)', display: 'inline-flex', alignItems: 'center' }}
                        >
                          {social.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Quote Banner underneath */}
          <Reveal delay={120}>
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
          </Reveal>
      </div>

      <style>{`
        .team-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 600px) {
          .team-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .team-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
