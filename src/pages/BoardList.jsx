import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { getBoardList, formatDate } from '../api/boardApi';

const PAGE_SIZE = 10;

function BoardList() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get('page')) || 1;
  const keyword = searchParams.get('keyword') || '';
  const searchType = searchParams.get('searchType') || 'title';

  const [inputKeyword, setInputKeyword] = useState(keyword);
  const [inputType, setInputType] = useState(searchType);
  const [data, setData] = useState({ list: [], totalCount: 0, totalPages: 1 });

  useEffect(() => {
    setData(getBoardList({ keyword, searchType, page, size: PAGE_SIZE }));
  }, [keyword, searchType, page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams({ keyword: inputKeyword, searchType: inputType, page: 1 });
  };

  const movePage = (p) => {
    setSearchParams({ keyword, searchType, page: p });
  };

  return (
    <div>
      <div className="title-bar">
        <h2>게시판 목록</h2>
        <button className="btn primary" onClick={() => navigate('/boards/new')}>
          글쓰기
        </button>
      </div>

      {/* 검색 */}
      <form className="search-bar" onSubmit={handleSearch}>
        <select value={inputType} onChange={(e) => setInputType(e.target.value)}>
          <option value="title">제목</option>
          <option value="content">내용</option>
          <option value="writer">작성자</option>
        </select>
        <input
          type="text"
          placeholder="검색어를 입력하세요"
          value={inputKeyword}
          onChange={(e) => setInputKeyword(e.target.value)}
        />
        <button type="submit" className="btn">검색</button>
      </form>

      <p className="total">전체 {data.totalCount}건</p>

      {/* 목록 테이블 */}
      <table className="board-table">
        <thead>
          <tr>
            <th style={{ width: '10%' }}>번호</th>
            <th>제목</th>
            <th style={{ width: '15%' }}>작성자</th>
            <th style={{ width: '20%' }}>작성일</th>
            <th style={{ width: '10%' }}>조회수</th>
          </tr>
        </thead>
        <tbody>
          {data.list.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty">게시글이 없습니다.</td>
            </tr>
          ) : (
            data.list.map((board) => (
              <tr key={board.id}>
                <td>{board.id}</td>
                <td className="left">
                  <Link to={`/boards/${board.id}`}>{board.title}</Link>
                </td>
                <td>{board.writer}</td>
                <td>{formatDate(board.createdAt)}</td>
                <td>{board.views}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* 페이징 */}
      <div className="pagination">
        <button disabled={page <= 1} onClick={() => movePage(page - 1)}>이전</button>
        {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            className={p === page ? 'active' : ''}
            onClick={() => movePage(p)}
          >
            {p}
          </button>
        ))}
        <button disabled={page >= data.totalPages} onClick={() => movePage(page + 1)}>다음</button>
      </div>
    </div>
  );
}

export default BoardList;