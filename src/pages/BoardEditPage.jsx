import { useNavigate, useParams } from 'react-router-dom';
import { useBoardDetail } from '../hooks/useBoardDetail';
import { updateBoard } from '../api/boardApi';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';
import ErrorState from '../components/common/ErrorState';
import BoardItemForm from '../components/board/BoardItemForm';

function BoardEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  // 상세 훅 재사용 (수정 화면에서는 조회수를 올리지 않음)
  const { board, loading, error, notFound, reload } = useBoardDetail(id);

  const handleSubmit = async (form) => {
    await updateBoard(id, form);
    alert('수정되었습니다.');
    navigate(`/boards/${id}`, { replace: true });
  };

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (notFound) {
    return <EmptyState icon="🔍" message="수정할 게시글이 없습니다." action={<Button to="/boards">목록으로</Button>} />;
  }

  return (
    <div>
      <h2>게시글 수정</h2>
      {/* 데이터를 불러온 뒤 렌더링하므로 initialValues가 폼 초기값으로 정확히 들어감 */}
      <BoardItemForm
        key={board.id}
        mode="edit"
        initialValues={board}
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </div>
  );
}

export default BoardEditPage;