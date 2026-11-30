import { SiteLink } from "./site-link";
const socialIcons = {
  GitHub: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 1.5a10.5 10.5 0 0 0-3.32 20.46c.53.1.72-.23.72-.51v-1.96c-2.93.64-3.55-1.25-3.55-1.25-.48-1.22-1.17-1.54-1.17-1.54-.96-.66.07-.65.07-.65 1.06.07 1.62 1.08 1.62 1.08.94 1.61 2.47 1.14 3.07.87.1-.68.37-1.14.67-1.4-2.34-.26-4.8-1.17-4.8-5.2 0-1.15.41-2.09 1.08-2.83-.1-.26-.47-1.34.11-2.79 0 0 .88-.28 2.89 1.08a10.1 10.1 0 0 1 5.26 0c2-1.36 2.88-1.08 2.88-1.08.58 1.45.22 2.53.11 2.79.68.74 1.08 1.68 1.08 2.83 0 4.04-2.47 4.93-4.82 5.2.38.33.72.97.72 1.96v2.89c0 .28.19.61.72.51A10.5 10.5 0 0 0 12 1.5Z"
    />
  ),
  LinkedIn: (
    <g transform="translate(2.5 2.5) scale(1.1875)" stroke="none">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.249-1.342-1.249S2.4 3.225 2.4 3.934c0 .694.52 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.432.568-.88 1.232-.88.869 0 1.216.663 1.216 1.635v3.866h2.4V9.25c0-2.22-1.184-3.252-2.763-3.252-1.274 0-1.845.7-2.165 1.193V6.17h-2.4c.03.678 0 7.225 0 7.225z"
      />
    </g>
  ),
  Email: (
    <path
      fill="currentColor"
      stroke="none"
      transform="translate(-1.2 -1.2) scale(1.1)"
      d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
    />
  ),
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
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              {socialIcons[name]}
            </svg>
          </SiteLink>
        ))}
      </nav>
    </footer>
  );
}

