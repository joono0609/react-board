import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useBoardDetail } from '../hooks/useBoardDetail';
import { deleteBoard, formatDate } from '../api/boardApi';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';
import ErrorState from '../components/common/ErrorState';

function BoardDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { board, loading, error, notFound, reload } = useBoardDetail(id, { countView: true });
  const [deleting, setDeleting] = useState(false); // 삭제 진행 상태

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

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (notFound) {
    return (
      <EmptyState
        icon="🔍"
        message="존재하지 않는 게시글입니다."
        action={<Button to="/boards">목록으로</Button>}
      />
    );
  }

  return (
    <div>
      <h2>게시글 상세</h2>
      <Card
        title={
          <>
            <h3 className="detail-title">{board.title}</h3>
            <div className="detail-meta">
              <span>작성자: {board.writer}</span>
              <span>작성일: {formatDate(board.created_at)}</span>
              {board.updated_at !== board.created_at && (
                <span>수정일: {formatDate(board.updated_at)}</span>
              )}
              <span>조회수: {board.views}</span>
            </div>
          </>
        }
        footer={
          <div className="button-group">
            <Button onClick={() => navigate(-1)}>목록</Button>
            <Button to={`/boards/${id}/edit`} variant="primary">수정</Button>
            <Button variant="danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? '삭제 중...' : '삭제'}
            </Button>
          </div>
        }
      >
        <div className="detail-content">{board.content}</div>
      </Card>
    </div>
  );
}

export default BoardDetailPage;