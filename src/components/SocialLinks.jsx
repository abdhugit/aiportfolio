import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SOCIAL_LINKS } from '../data/navigation';

export const SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedin,
};

/**
 * Reusable list of external social icon links (GitHub, LinkedIn)
 * shared by Navbar and Footer.
 */
function SocialLinks({ links = SOCIAL_LINKS, itemClassName = '' }) {
  return (
    <div className="flex items-center gap-2">
      {links.map((social) => {
        const Icon = SOCIAL_ICONS[social.id];
        return (
          <a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.label} profile (opens in new tab)`}
            className={`rounded-lg p-2 text-text-secondary hover:bg-bg-tertiary hover:text-text-primary transition-colors ${itemClassName}`}
          >
            {Icon && <Icon className="h-5 w-5" aria-hidden="true" />}
          </a>
        );
      })}
    </div>
  );
}

export default SocialLinks;
