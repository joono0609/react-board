import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getBoard, createBoard, updateBoard } from '../api/boardApi';

const initialForm = { title: '', writer: '', content: '' };

function BoardForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  // 수정 모드일 때 기존 데이터 불러오기
  useEffect(() => {
    if (!isEdit) return;
    const board = getBoard(id);
    if (!board) {
      alert('존재하지 않는 게시글입니다.');
      navigate('/boards');
      return;
    }
    setForm({ title: board.title, writer: board.writer, content: board.content });
  }, [id, isEdit, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // 유효성 검사
  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = '제목을 입력하세요.';
    else if (form.title.length > 100) newErrors.title = '제목은 100자 이내로 입력하세요.';
    if (!form.writer.trim()) newErrors.writer = '작성자를 입력하세요.';
    if (!form.content.trim()) newErrors.content = '내용을 입력하세요.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (isEdit) {
      updateBoard(id, form);
      alert('수정되었습니다.');
      navigate(`/boards/${id}`);
    } else {
      const created = createBoard(form);
      alert('등록되었습니다.');
      navigate(`/boards/${created.id}`);
    }
  };

  return (
    <div>
      <h2>{isEdit ? '게시글 수정' : '게시글 등록'}</h2>

      <form className="board-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="title">제목</label>
          <input id="title" name="title" value={form.title} onChange={handleChange} />
          {errors.title && <p className="error">{errors.title}</p>}
        </div>

        <div className="form-row">
          <label htmlFor="writer">작성자</label>
          <input
            id="writer"
            name="writer"
            value={form.writer}
            onChange={handleChange}
            disabled={isEdit} // 수정 시 작성자 변경 불가
          />
          {errors.writer && <p className="error">{errors.writer}</p>}
        </div>

        <div className="form-row">
          <label htmlFor="content">내용</label>
          <textarea id="content" name="content" rows="12" value={form.content} onChange={handleChange} />
          {errors.content && <p className="error">{errors.content}</p>}
        </div>

        <div className="button-group">
          <button type="button" className="btn" onClick={() => navigate(-1)}>취소</button>
          <button type="submit" className="btn primary">{isEdit ? '수정' : '등록'}</button>
        </div>
      </form>
    </div>
  );
}

export default BoardForm;