import Image from "next/image";

export function HomeBio() {
  return (
    <section id="bio" className="page-section text-left" tabIndex={-1} aria-labelledby="bio-title">
      <div className="home-bio-layout">
        <h2 id="bio-title" className="mb-3 text-base font-bold uppercase">About</h2>
        <Portrait />
        <p className="text-base leading-[26px] text-muted">
          Hi! I’m Marius, an Information Technology student, drone pilot, project lead and ultrarunner from Turku, Finland. I combine hands-on experience in electronics, industrial drone maintenance and manufacturing with a background in military surveillance, software development and leadership. I enjoy building things, solving technical problems and taking responsibility. I’m particularly interested in defence technology, hardware and industrial engineering, and I want to contribute to the development and production of technology that makes a meaningful difference.
        </p>
      </div>
    </section>
  );
}

export function Portrait() {
  return (
    <div className="home-portrait">
      <svg className="absolute size-0" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="home-portrait-clip" clipPathUnits="objectBoundingBox" transform="scale(0.005)">
            <path
              d="M38.9,-67.6C50.1,-60.9,58.5,-49.8,62.8,-37.8C67,-25.8,66.9,-12.9,65.6,-0.8C64.3,11.3,61.6,22.7,57.7,35.3C53.9,47.9,48.8,61.8,39,71.9C29.1,82,14.6,88.3,-0.9,89.9C-16.5,91.6,-32.9,88.5,-45.9,80.3C-58.9,72,-68.4,58.5,-76.8,44.3C-85.1,30,-92.1,15,-89.8,1.3C-87.5,-12.4,-75.9,-24.7,-63.8,-32.4C-51.7,-40.1,-39.2,-43.1,-28.5,-50C-17.8,-56.9,-8.9,-67.6,2.5,-72C13.9,-76.3,27.7,-74.2,38.9,-67.6Z"
              transform="translate(100 100)"
            />
          </clipPath>
        </defs>
      </svg>
      <div className="portrait-frame">
        <Image
          className="portrait-photo"
          src="/marius_ranta_sf_nov_2026.jpeg"
          alt="Portrait of Marius Ranta"
          width={4284}
          height={5712}
          sizes="396px"
          loading="eager"
        />
      </div>
    </div>
  );
}
