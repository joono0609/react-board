import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getBoard, deleteBoard, formatDate } from '../api/boardApi';

function BoardDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [board, setBoard] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const viewed = useRef(false); // StrictMode에서 조회수가 2번 오르는 것 방지

  useEffect(() => {
    const data = getBoard(id, !viewed.current);
    viewed.current = true;

    if (data) setBoard(data);
    else setNotFound(true);
  }, [id]);

  const handleDelete = () => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;
    deleteBoard(id);
    alert('삭제되었습니다.');
    navigate('/boards');
  };

  if (notFound) {
    return (
      <div>
        <p>존재하지 않는 게시글입니다.</p>
        <button className="btn" onClick={() => navigate('/boards')}>목록으로</button>
      </div>
    );
  }

  if (!board) return <p>불러오는 중...</p>;

  return (
    <div>
      <h2>게시글 상세</h2>

      <div className="detail">
        <h3 className="detail-title">{board.title}</h3>
        <div className="detail-meta">
          <span>작성자: {board.writer}</span>
          <span>작성일: {formatDate(board.createdAt)}</span>
          {board.updatedAt !== board.createdAt && (
            <span>수정일: {formatDate(board.updatedAt)}</span>
          )}
          <span>조회수: {board.views}</span>
        </div>
        <div className="detail-content">{board.content}</div>
      </div>

      <div className="button-group">
        <button className="btn" onClick={() => navigate(-1)}>목록</button>
        <button className="btn primary" onClick={() => navigate(`/boards/${id}/edit`)}>수정</button>
        <button className="btn danger" onClick={handleDelete}>삭제</button>
      </div>
    </div>
  );
}

export default BoardDetail;