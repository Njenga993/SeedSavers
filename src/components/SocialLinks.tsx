import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const LINKS = [
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100064035750734', Icon: FaFacebookF },
  { label: 'X', href: 'https://x.com/Seedsavers_KE', Icon: FaXTwitter },
  { label: 'Instagram', href: 'https://www.instagram.com/seedsavers_network', Icon: FaInstagram },
  { label: 'YouTube', href: 'https://www.youtube.com/@seedsaversnetworkkenya8211', Icon: FaYoutube },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/seed-savers-kenya-930346284', Icon: FaLinkedinIn },
];

const SocialLinks = () => (
  <ul className="sn-social">
    {LINKS.map(({ label, href, Icon }) => (
      <li key={label}>
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
          <Icon aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
