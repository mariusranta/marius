import { SiteLink } from "./site-link";
const socialIcons = {
  GitHub: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 1.5a10.5 10.5 0 0 0-3.32 20.46c.53.1.72-.23.72-.51v-1.96c-2.93.64-3.55-1.25-3.55-1.25-.48-1.22-1.17-1.54-1.17-1.54-.96-.66.07-.65.07-.65 1.06.07 1.62 1.08 1.62 1.08.94 1.61 2.47 1.14 3.07.87.1-.68.37-1.14.67-1.4-2.34-.26-4.8-1.17-4.8-5.2 0-1.15.41-2.09 1.08-2.83-.1-.26-.47-1.34.11-2.79 0 0 .88-.28 2.89 1.08a10.1 10.1 0 0 1 5.26 0c2-1.36 2.88-1.08 2.88-1.08.58 1.45.22 2.53.11 2.79.68.74 1.08 1.68 1.08 2.83 0 4.04-2.47 4.93-4.82 5.2.38.33.72.97.72 1.96v2.89c0 .28.19.61.72.51A10.5 10.5 0 0 0 12 1.5Z"
    />
  ),
  LinkedIn: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10.5V17m4 0v-6.5m0 2.5a2.5 2.5 0 0 1 5 0v4M8 7h.01" /></>,
  Email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
};

type SocialName = keyof typeof socialIcons;

const socialDestinations: Partial<Record<SocialName, string>> = {
  GitHub: "https://github.com/mariusranta",
  LinkedIn: "https://www.linkedin.com/in/marius-ranta/",
  Email: "mariusranta@gmail.com",
};
const socialOrder: SocialName[] = ["GitHub", "LinkedIn", "Email"];

export function SidebarSocialLinks() {
  const links = socialOrder.flatMap((name) => {
    const destination = socialDestinations[name]?.trim();
    if (!destination || destination.startsWith("[")) return [];

    return [{ name, href: name === "Email" ? `mailto:${destination}` : destination }];
  });

  if (links.length === 0) return null;

  return (
    <footer className="sidebar-footer">
      <nav aria-label="Social links" className="social-nav">
        {links.map(({ name, href }) => (
          <SiteLink key={name} href={href} aria-label={name}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              {socialIcons[name]}
            </svg>
          </SiteLink>
        ))}
      </nav>
    </footer>
  );
}
