import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COPY, LANGUAGE_TRACKS, type Lang, type TrackKey } from '../../../data/cilukataData';
import { Reveal } from '../../atoms';
import { SectionHeader } from '../../molecules';

export interface LanguagesSectionProps {
  lang: Lang;
}

export function LanguagesSection({ lang }: LanguagesSectionProps) {
  const [activeTrack, setActiveTrack] = useState<TrackKey>('mandarin');
  const locale = lang === 'id' ? 'id-ID' : 'en-US';
  const track = LANGUAGE_TRACKS.find((t) => t.id === activeTrack) ?? LANGUAGE_TRACKS[0];
  const maxJpExercises = 4000;

  return (
    <section id="languages" className="section">
      <div className="container">
        <Reveal variant="up" duration={950}>
          <SectionHeader
            eyebrow={COPY.languages.eyebrow[lang]}
            title={COPY.languages.title[lang]}
            subtitle={COPY.languages.subtitle[lang]}
          />
        </Reveal>

        <Reveal variant="fade" delay={150} duration={900}>
          <div className="track-tabs" role="tablist" aria-label="Language tracks">
            {LANGUAGE_TRACKS.map((item) => {
              const isActive = item.id === activeTrack;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`track-tab${isActive ? ' active' : ''}`}
                  style={isActive ? { backgroundColor: item.accentColor } : undefined}
                  onClick={() => setActiveTrack(item.id)}
                >
                  <span>{item.title[lang]}</span>
                  <span style={{ opacity: 0.78, fontSize: '0.8rem' }}>{item.code}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal variant="scale" delay={220} duration={1050}>
          <div key={activeTrack} className="track-panel panel-switch" role="tabpanel">
            <div className="track-banner" style={{ backgroundColor: track.softBg }}>
              <div>
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    letterSpacing: '0.06em',
                    color: track.accentColor,
                  }}
                >
                  {track.code}
                </span>
                <div
                  className="track-glyph"
                  style={{
                    color: track.accentColor,
                    fontFamily:
                      track.id === 'japanese'
                        ? 'var(--font-jp)'
                        : track.id === 'english'
                          ? 'var(--font-sans)'
                          : 'var(--font-hanzi)',
                  }}
                >
                  {track.scriptSample}
                </div>
              </div>

              <div className="track-metrics">
                <div className="track-metric">
                  <strong>{track.sections.toLocaleString(locale)}</strong>
                  <span>{lang === 'id' ? 'Bagian' : 'Sections'}</span>
                </div>
                <div className="track-metric">
                  <strong>{track.units.toLocaleString(locale)}</strong>
                  <span>Unit</span>
                </div>
                <div className="track-metric">
                  <strong>{track.lessons.toLocaleString(locale)}</strong>
                  <span>{lang === 'id' ? 'Pelajaran' : 'Lessons'}</span>
                </div>
                <div className="track-metric">
                  <strong>{track.exercises.toLocaleString(locale)}</strong>
                  <span>{lang === 'id' ? 'Soal' : 'Exercises'}</span>
                </div>
              </div>
            </div>

            <div className="track-details">
              <h3>{track.title[lang]}</h3>
              <p>{track.subtitle[lang]}</p>

              <ul className="check-list">
                {track.highlights[lang].map((point) => (
                  <li key={point}>
                    <CheckCircle2
                      size={18}
                      color={track.accentColor}
                      style={{ flexShrink: 0, marginTop: 3 }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {track.levels && (
                <div className="jlpt-grid">
                  {track.levels.map((lvl, idx) => (
                    <div className="jlpt-row" key={lvl.label}>
                      <div className="jlpt-label">
                        <span>{lvl.label}</span>
                        {lvl.note && <span className="jlpt-beta">{lvl.note}</span>}
                      </div>
                      <div className="bar-track" aria-hidden="true">
                        <div
                          className="bar-fill bar-grow"
                          style={{
                            width: `${Math.min(100, (lvl.exercises / maxJpExercises) * 100)}%`,
                            animationDelay: `${idx * 110}ms`,
                          }}
                        />
                      </div>
                      <span style={{ textAlign: 'right', color: 'var(--ink-muted)', fontWeight: 600 }}>
                        {lvl.exercises.toLocaleString(locale)} {lang === 'id' ? 'soal' : 'ex.'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
