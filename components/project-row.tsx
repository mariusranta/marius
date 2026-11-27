import Image from "next/image";
import { SiteLink } from "@/components/site-link";

type ProjectRowProps = {
  slug: string;
  title: string;
  summary: string;
  thumbnail?: string;
  thumbnailAlt?: string;

  metric?: string;
  status?: string;
  technologies?: readonly string[];
};

export function ProjectThumbnail({ src, alt, detail = false }: { src: string; alt: string; detail?: boolean }) {
  return (
    <Image
      className="project-thumbnail"
      src={src}
      unoptimized={src.startsWith("https://i.ytimg.com/vi/")}
      alt={alt}
      width={960}
      height={540}
      sizes={detail ? "(max-width: 768px) 90vw, 704px" : "(max-width: 639px) 90vw, (max-width: 1023px) 25vw, 160px"}
    />
  );
}

export function ProjectRow({ slug, title, summary, thumbnail, thumbnailAlt, metric, status, technologies }: ProjectRowProps) {
  return (
    <li className="content-row project-row">
      {thumbnail ? (
        <ProjectThumbnail src={thumbnail} alt={thumbnailAlt ?? ""} />
      ) : (
        <div className="project-thumbnail project-thumbnail-placeholder place-items-center text-lg text-accent" aria-hidden="true">▶</div>
      )}
      <div className="min-w-0">
        <h3 className="row-title">
          <SiteLink className="row-link" href={ `/projects/${slug}`}>{title}</SiteLink>
        </h3>
        <p className="mt-2 text-[15px] leading-6 text-muted">{summary}</p>
        {metric && <p className="mt-2 text-sm font-semibold">{metric}</p>}
        {(status || Boolean(technologies?.length)) && (
          <ul className="tag-list" aria-label="Project tags">
            {status && <li>{status}</li>}
            {technologies?.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        )}
      </div>
    </li>
  );
}
