import { useNavigate } from 'react-router-dom';
import { createBoard } from '../api/boardApi';
import BoardItemForm from '../components/board/BoardItemForm';

function BoardCreatePage() {
  const navigate = useNavigate();

  const handleSubmit = async (form) => {
    const created = await createBoard(form); // 실패하면 throw → 폼에서 에러 표시
    alert('등록되었습니다.');
    navigate(`/boards/${created.id}`, { replace: true });
  };

  return (
    <div>
      <h2>게시글 등록</h2>
      <BoardItemForm mode="create" onSubmit={handleSubmit} onCancel={() => navigate(-1)} />
    </div>
  );
}

export default BoardCreatePage;