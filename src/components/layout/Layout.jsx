import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

/** 공통 레이아웃: 네비게이션 + 본문 + 푸터 */
function Layout() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">© React + Supabase 게시판</footer>
    </>
  );
}

export default Layout;