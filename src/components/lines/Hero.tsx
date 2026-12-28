import Image from 'next/image';
import Link from 'next/link';
import { PROFILE } from '@/content/profile';
import { RESUME_PDF } from '@/content/lines';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';

/** One idea per screen: the name, one line about the work, and a single glass card of facts. */
export function Hero() {
  const latest = PROFILE.experience[0];

  return (
    <section data-tour="hero" data-pip-mood="ambient" className="night-hero">
      <div className="wrap night-hero-grid">
        <div className="night-hero-copy">
          <p className="glass-pill hero-in">
            <span className="pill-dot" aria-hidden="true" />
            Open to internships and engineering roles
          </p>
          <h1 className="night-name">
            <span className="hero-word">
              <span>Mitul</span>
            </span>
            <span className="hero-word">
              <span>Bhatia</span>
            </span>
          </h1>
          <p className="hero-in night-role">{PROFILE.primaryTitle}</p>
          <p className="hero-in night-lead">{PROFILE.positioning}</p>
          <div className="hero-in mt-10 flex flex-wrap gap-3">
            <Link href="/#systems" className="btn btn-primary">
              See the systems
              <ArrowRight />
            </Link>
            <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Resume PDF
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <aside className="hero-in night-card glass" aria-label="At a glance">
          <div className="flex items-center gap-4">
            <Image
              src="/assets/profile.jpg"
              alt="Portrait of Mitul Bhatia"
              width={160}
              height={160}
              priority
              className="h-20 w-20 flex-none rounded-2xl object-cover ring-1 ring-white/30"
            />
            <div>
              <p className="t-sign text-muted">Based in</p>
              <p className="text-lg font-semibold leading-snug">{PROFILE.location}</p>
            </div>
          </div>
          <dl className="night-facts">
            <div>
              <dt className="t-sign text-muted">Most recently</dt>
              <dd className="font-semibold leading-snug">
                {latest.role}, {latest.organization}
                <span className="t-data mt-1 block font-normal text-muted">{latest.tenure}</span>
              </dd>
            </div>
            <div>
              <dt className="t-sign text-muted">Studying</dt>
              <dd className="font-semibold leading-snug">
                {PROFILE.degree}
                <span className="t-data mt-1 block font-normal text-muted">
                  CGPA {PROFILE.cgpa} · {PROFILE.years}
                </span>
              </dd>
            </div>
          </dl>
          <Link href="/contact" className="text-link">
            Get in touch
            <ArrowRight size={15} />
          </Link>
        </aside>
      </div>
    </section>
  );
}
