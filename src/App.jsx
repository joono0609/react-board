import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import BoardList from './pages/BoardList';
import BoardDetail from './pages/BoardDetail';
import BoardForm from './pages/BoardForm';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <header className="header">
        <Link to="/boards">📋 Joono's 정리마당</Link>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/boards" replace />} />
          <Route path="/boards" element={<BoardList />} />              {/* 목록 조회 */}
          <Route path="/boards/new" element={<BoardForm />} />          {/* 등록 */}
          <Route path="/boards/:id" element={<BoardDetail />} />        {/* 상세 조회 */}
          <Route path="/boards/:id/edit" element={<BoardForm />} />     {/* 수정 */}
          <Route path="*" element={<p>페이지를 찾을 수 없습니다.</p>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;