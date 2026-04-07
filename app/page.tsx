'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const SERVICES = [{"title": "Damenfrisur", "desc": "Individuelle Schnitte, Styling und Pflege für Ihren perfekten Look."}, {"title": "Herrenfrisur", "desc": "Präzise Schnitte und klassisches Barbering für den modernen Mann."}, {"title": "Coloration", "desc": "Färben, Balayage und Strähnen – abgestimmt auf Ihren Typ."}, {"title": "Hochzeitsstyling", "desc": "Unvergessliche Brautfrisuren und Styling für Ihren großen Tag."}, {"title": "Pflegebehandlung", "desc": "Intensive Haarkuren und Pflegeprogramme für gesundes Haar."}]

const fadeUp = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
}

export default function Page() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 70)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif", backgroundColor: '#FAFAF8', color: '#1A1A1A', margin: 0, padding: 0 }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href='https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap' rel="stylesheet" />

      {/* ── NavBar ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: scrolled ? '0.9rem 5%' : '1.5rem 5%',
        backgroundColor: scrolled ? 'rgba(255,255,255,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.07)' : 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'all 0.35s ease', boxSizing: 'border-box'
      }}>
        <span
          onClick={() => scrollTo('hero')}
          style={{
            fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: '1.2rem',
            color: scrolled ? '#1A1A1A' : 'white', cursor: 'pointer',
            transition: 'color 0.35s', letterSpacing: '-0.01em'
          }}
        >
          Hair Design Milano
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          {['leistungen', 'kontakt'].map(id => (
            <button key={id} onClick={() => scrollTo(id)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: scrolled ? '#8A8A8A' : 'rgba(255,255,255,0.8)',
              fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: '0.88rem', fontWeight: 500,
              transition: 'color 0.3s', padding: 0, textTransform: 'capitalize'
            }}>
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('kontakt')}
            style={{
              backgroundColor: '#C9A96E', color: 'white',
              border: 'none', padding: '0.65rem 1.5rem',
              fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: '0.85rem',
              fontWeight: 600, letterSpacing: '0.04em', cursor: 'pointer',
            }}
          >
            Kontakt
          </motion.button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section id="hero" style={{ height: '100vh', position: 'relative', overflow: 'hidden' }}>
        <img
          src='https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&q=80&auto=format&fit=crop'
          alt='Hair Design Milano'
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.32) 100%)'
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center', padding: '0 8%', maxWidth: '1000px'
        }}>
          <motion.span
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            style={{
              color: '#C9A96E', fontSize: '0.75rem', fontWeight: 600,
              letterSpacing: '0.35em', textTransform: 'uppercase',
              fontFamily: "'DM Sans', system-ui, sans-serif", marginBottom: '1.25rem', display: 'block'
            }}
          >
            Schönheit mit Stil
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: 'easeOut' }}
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.8rem, 6.5vw, 6rem)',
              color: 'white', fontWeight: 700,
              lineHeight: 1.06, margin: '0 0 1rem 0',
              letterSpacing: '-0.025em'
            }}
          >
            Hair Design Milano
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            style={{
              color: 'rgba(255,255,255,0.72)', fontSize: '1.1rem', fontWeight: 300,
              margin: '0 0 0.5rem 0', fontFamily: "'DM Sans', system-ui, sans-serif"
            }}
          >
            Friseur · Monheim am Rhein
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.8 }}
            style={{
              color: 'rgba(255,255,255,0.55)', fontSize: '1rem', fontStyle: 'italic',
              margin: '0 0 2.5rem 0', fontFamily: "'Playfair Display', Georgia, serif"
            }}
          >
            Schönheit mit Stil
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
          >
            <motion.button
              whileHover={{ scale: 1.04, backgroundColor: '#fff', color: '#C9A96E' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('kontakt')}
              style={{
                backgroundColor: '#C9A96E', color: 'white', border: 'none',
                padding: '1rem 2.5rem', fontSize: '0.88rem', fontWeight: 600,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                cursor: 'pointer', fontFamily: "'DM Sans', system-ui, sans-serif",
                transition: 'all 0.3s'
              }}
            >
              Kontakt aufnehmen
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('leistungen')}
              style={{
                backgroundColor: 'transparent', color: 'white',
                border: '1px solid rgba(255,255,255,0.5)',
                padding: '1rem 2.5rem', fontSize: '0.88rem', fontWeight: 500,
                letterSpacing: '0.06em', textTransform: 'uppercase',
                cursor: 'pointer', fontFamily: "'DM Sans', system-ui, sans-serif",
                transition: 'all 0.3s'
              }}
            >
              Leistungen
            </motion.button>
          </motion.div>
        </div>
        {/* Scroll-Indikator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          style={{
            position: 'absolute', bottom: '2.5rem', left: '50%',
            transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: '0.5rem'
          }}
        >
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: "'DM Sans', system-ui, sans-serif" }}>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}
            style={{ width: '1px', height: '40px', backgroundColor: 'rgba(255,255,255,0.3)' }}
          />
        </motion.div>
      </section>

      {/* ── About ── */}
      <section style={{ padding: '7rem 5%', backgroundColor: '#FAFAF8' }}>
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}
        >
          <motion.div variants={fadeUp}>
            <span style={{
              display: 'block', color: '#C9A96E', fontSize: '0.75rem',
              letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 600,
              fontFamily: "'DM Sans', system-ui, sans-serif", marginBottom: '1rem'
            }}>Über uns</span>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
              fontWeight: 700, color: '#1A1A1A',
              margin: '0 0 1.5rem 0', letterSpacing: '-0.01em', lineHeight: 1.15
            }}>
              Hair Design Milano
            </h2>
            <p style={{
              color: '#8A8A8A', fontSize: '1.05rem', lineHeight: 1.8,
              fontFamily: "'DM Sans', system-ui, sans-serif", fontWeight: 300, margin: '0 0 2rem 0'
            }}>
              Hair Design Milano steht für Qualität und persönlichen Service in Monheim am Rhein. Wir freuen uns auf Ihren Besuch.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '2px', backgroundColor: '#C9A96E' }} />
              <span style={{ color: '#8A8A8A', fontSize: '0.9rem', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                Friseur · Monheim am Rhein
              </span>
            </div>
          </motion.div>
          <motion.div variants={fadeUp} style={{ position: 'relative' }}>
            <img
              src='https://images.unsplash.com/photo-1560869713-7d0a29430803?w=800&q=80&auto=format&fit=crop'
              alt='Hair Design Milano'
              style={{
                width: '100%', height: '420px', objectFit: 'cover',
                display: 'block'
              }}
            />
            <div style={{
              position: 'absolute', bottom: '-1.5rem', left: '-1.5rem',
              backgroundColor: '#C9A96E',
              width: '100px', height: '100px',
              zIndex: -1
            }} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── Leistungen ── */}
      <section id="leistungen" style={{ padding: '7rem 5%', backgroundColor: '#F5F2ED' }}>
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          style={{ maxWidth: '1200px', margin: '0 auto' }}
        >
          <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
            <span style={{
              display: 'block', color: '#C9A96E', fontSize: '0.75rem',
              letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 600,
              fontFamily: "'DM Sans', system-ui, sans-serif", marginBottom: '1rem'
            }}>Was wir anbieten</span>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
              fontWeight: 700, color: '#1A1A1A',
              margin: 0, letterSpacing: '-0.01em'
            }}>Unsere Leistungen</h2>
          </motion.div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem'
          }}>
            {SERVICES.map((s, i) => (
              <motion.div
                key={i} variants={fadeUp}
                whileHover={{ y: -6, boxShadow: '0 24px 48px rgba(0,0,0,0.10)' }}
                style={{
                  backgroundColor: 'white',
                  padding: '2.5rem 2rem',
                  transition: 'box-shadow 0.3s, transform 0.3s',
                }}
              >
                <span style={{
                  display: 'block',
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '2.2rem', fontWeight: 700,
                  color: '#C9A96E', marginBottom: '1.25rem', lineHeight: 1
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.2rem', fontWeight: 600,
                  color: '#1A1A1A', margin: '0 0 0.75rem 0'
                }}>{s.title}</h3>
                <p style={{
                  color: '#8A8A8A', fontSize: '0.92rem',
                  lineHeight: 1.75, margin: 0,
                  fontFamily: "'DM Sans', system-ui, sans-serif", fontWeight: 300
                }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Kontakt ── */}
      <section id="kontakt" style={{
        padding: '8rem 5%',
        backgroundColor: '#1A1A1A',
        color: 'white'
      }}>
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}
        >
          <motion.span variants={fadeUp} style={{
            display: 'block', color: '#C9A96E', fontSize: '0.75rem',
            letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 600,
            fontFamily: "'DM Sans', system-ui, sans-serif", marginBottom: '1rem'
          }}>Sprechen wir miteinander</motion.span>
          <motion.h2 variants={fadeUp} style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: 700, margin: '0 0 3rem 0', letterSpacing: '-0.02em'
          }}>
            Jetzt Kontakt aufnehmen
          </motion.h2>
          
          <motion.a
            variants={fadeUp}
            href="tel:02173 57497"
            style={{
              display: 'inline-block', fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              color: 'white', textDecoration: 'none',
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 700, letterSpacing: '-0.02em',
              borderBottom: '3px solid #C9A96E',
              paddingBottom: '0.25rem', marginBottom: '1.5rem'
            }}
          >
            02173 57497
          </motion.a>
          <motion.p variants={fadeUp} style={{
            color: 'rgba(255,255,255,0.6)', fontSize: '1rem',
            fontFamily: "'DM Sans', system-ui, sans-serif", marginTop: '1.5rem'
          }}>📍 Monheim am Rhein</motion.p>
          
          <motion.div variants={fadeUp} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
            <span style={{ fontSize: '1.5rem' }}>⭐</span>
            <span style={{ color: 'white', fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: '1.1rem', fontWeight: 600 }}>
              4.9 / 5 auf Google
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Footer ── */}
      <footer style={{
        backgroundColor: '#1A1A1A',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: '1.75rem 5%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: '0.4rem', flexWrap: 'wrap'
      }}>
        <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
          © 2026 Hair Design Milano · Website erstellt von
        </span>
        <a
          href="https://comole-digital.de/"
          target="_blank" rel="noopener noreferrer"
          style={{
            color: '#C9A96E', fontSize: '0.78rem',
            textDecoration: 'none', fontWeight: 700,
            fontFamily: "'DM Sans', system-ui, sans-serif"
          }}
        >
          Comole Digital
        </a>
      </footer>
    </div>
  )
}
