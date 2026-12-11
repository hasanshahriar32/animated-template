import NavBar from '@/components/ui/NavBar';

const LINKS = [
  { href: '#origins', label: 'Origins' },
  { href: '#cabinet', label: 'Cabinet' },
  { href: '#accord', label: 'Accord' },
  { href: '#noses', label: 'Noses' },
  { href: '#visit', label: 'Visit' }
];

/** navigation: the name at the left, Origins, Cabinet and Book a session links and a menu button; a full-screen menu with five links, address and hours */
export default function Nav() {
  return (
    <NavBar>
      <nav aria-label="Menu">
        <ul className="nav-menu__list" data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-text-2 m-link-2" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav-menu__foot m-text-4">
        <p>1 Example Street, Leith, Edinburgh</p>
        <p>Thursday to Saturday, by appointment</p>
      </div>
    </NavBar>
  );
}
