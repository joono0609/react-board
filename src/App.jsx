import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import BoardListPage from './pages/BoardListPage';
import BoardDetailPage from './pages/BoardDetailPage';
import BoardCreatePage from './pages/BoardCreatePage';
import BoardEditPage from './pages/BoardEditPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout 안의 <Outlet />에 아래 페이지가 표시됨 → 모든 페이지에 네비게이션 바 공통 적용 */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />                        {/* 1. 홈 */}
          <Route path="/boards" element={<BoardListPage />} />             {/* 2. 목록 */}
          <Route path="/boards/new" element={<BoardCreatePage />} />       {/* 3. 등록 */}
          <Route path="/boards/:id" element={<BoardDetailPage />} />       {/* 4. 상세 */}
          <Route path="/boards/:id/edit" element={<BoardEditPage />} />    {/* 5. 수정 */}
          <Route path="/about" element={<AboutPage />} />                  {/* 6. 소개 */}
          <Route path="*" element={<NotFoundPage />} />                    {/* 7. Not Found */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;