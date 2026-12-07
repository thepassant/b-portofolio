import { profile } from '@/constants/PortfolioData';

const currentYear = new Date().getFullYear();

const Footer = () => (
  <footer className="site-footer">
    © {currentYear} {profile.name} · {profile.location}
  </footer>
);

export default Footer;
