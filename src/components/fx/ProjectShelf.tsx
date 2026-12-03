'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { PROJECTS } from '@/content/projects';
import { ArrowRight } from '@/components/ui/icons';

/** Every project as a small book. The cover swings open on its spine to show the problem and a link. */
export function ProjectShelf() {
  const books = PROJECTS.filter((project) => project.image);
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className="wrap section !pt-0" aria-labelledby="shelf-heading">
      <h2 id="shelf-heading" className="t-h2">
        On the shelf
      </h2>
      <p className="t-body mt-3 max-w-[56ch] text-muted">
        The same projects as books. Open one to read the problem it solves.
      </p>
      <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {books.map((project) => {
          const isOpen = open === project.slug;
          return (
            <li key={project.slug} className="fx-book-wrap">
              <div className={`fx-book ${isOpen ? 'is-open' : ''}`}>
                <div className="fx-book-page">
                  <p className="t-sign text-muted">Problem</p>
                  <p className="mt-2 text-sm leading-6 text-pretty">{project.problem}</p>
                  <p className="t-data mt-3 !text-xs text-muted">{project.stack.slice(0, 3).join(' · ')}</p>
                  <Link
                    href={`/work/${project.slug}`}
                    tabIndex={isOpen ? 0 : -1}
                    className="text-link mt-4 !flex text-sm"
                  >
                    Case study
                    <ArrowRight size={15} />
                  </Link>
                </div>
                <button
                  type="button"
                  className="fx-book-cover"
                  aria-expanded={isOpen}
                  aria-label={`${isOpen ? 'Close' : 'Open'} ${project.title}`}
                  onClick={() => setOpen(isOpen ? null : project.slug)}
                >
                  <Image src={project.image!} alt="" fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover" />
                  <span className="fx-book-title">{project.title}</span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
