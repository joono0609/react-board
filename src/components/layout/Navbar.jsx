import { Link, NavLink } from 'react-router-dom';

const DEFAULT_LINKS = [
  { to: '/', label: '홈', end: true },
  { to: '/boards', label: '게시판', end: true },
  { to: '/boards/new', label: '글쓰기' },
  { to: '/about', label: '소개' },
];

/**
 * 상단 네비게이션 바
 * @param {{ title?: string, links?: {to: string, label: string, end?: boolean}[] }} props
 */
function Navbar({ title = 'Joono 의  정리마당', links = DEFAULT_LINKS }) {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">📋 {title}</Link>
      <nav className="navbar-menu">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end} // end: 하위 경로(/boards/3)에서는 활성화하지 않음
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;