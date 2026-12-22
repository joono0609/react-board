import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getBoard, increaseViews, deleteBoard, formatDate } from '../api/boardApi';

function BoardDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [board, setBoard] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | success | notFound | error
  const [deleting, setDeleting] = useState(false);
  const viewedId = useRef(null); // StrictMode에서 조회수가 2번 오르는 것 방지

  useEffect(() => {
    let ignore = false;

    const fetchBoard = async () => {
      setStatus('loading');
      try {
        // 같은 글에 대해 한 번만 조회수 증가
        if (viewedId.current !== id) {
          viewedId.current = id;
          await increaseViews(id);
        }

        const data = await getBoard(id);
        if (ignore) return;

        if (data) {
          setBoard(data);
          setStatus('success');
        } else {
          setStatus('notFound');
        }
      } catch (err) {
        console.error(err);
        if (!ignore) setStatus('error');
      }
    };

    fetchBoard();
    return () => { ignore = true; };
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;

    setDeleting(true);
    try {
      await deleteBoard(id);
      alert('삭제되었습니다.');
      navigate('/boards', { replace: true });
    } catch (err) {
      console.error(err);
      alert('삭제 중 오류가 발생했습니다.');
      setDeleting(false);
    }
  };

  if (status === 'loading') return <p>불러오는 중...</p>;

  if (status === 'notFound' || status === 'error') {
    return (
      <div>
        <p>{status === 'notFound' ? '존재하지 않는 게시글입니다.' : '게시글을 불러오지 못했습니다.'}</p>
        <button className="btn" onClick={() => navigate('/boards')}>목록으로</button>
      </div>
    );
  }

  return (
    <div>
      <h2>게시글 상세</h2>

      <div className="detail">
        <h3 className="detail-title">{board.title}</h3>
        <div className="detail-meta">
          <span>작성자: {board.writer}</span>
          <span>작성일: {formatDate(board.created_at)}</span>
          {board.updated_at !== board.created_at && (
            <span>수정일: {formatDate(board.updated_at)}</span>
          )}
          <span>조회수: {board.views}</span>
        </div>
        <div className="detail-content">{board.content}</div>
      </div>

      <div className="button-group">
        <button className="btn" onClick={() => navigate(-1)}>목록</button>
        <button className="btn primary" onClick={() => navigate(`/boards/${id}/edit`)}>수정</button>
        <button className="btn danger" onClick={handleDelete} disabled={deleting}>
          {deleting ? '삭제 중...' : '삭제'}
        </button>
      </div>
    </div>
  );
}

export default BoardDetail;