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
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);

  // 수정 모드: 기존 데이터 불러오기 (조회수는 올리지 않음)
  useEffect(() => {
    if (!isEdit) return;
    let ignore = false;

    const fetchBoard = async () => {
      try {
        const board = await getBoard(id);
        if (ignore) return;
        if (!board) {
          alert('존재하지 않는 게시글입니다.');
          navigate('/boards', { replace: true });
          return;
        }
        setForm({ title: board.title, writer: board.writer, content: board.content });
      } catch (err) {
        console.error(err);
        if (!ignore) {
          alert('게시글을 불러오지 못했습니다.');
          navigate('/boards', { replace: true });
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchBoard();
    return () => { ignore = true; };
  }, [id, isEdit, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // 유효성 검사 (DB 제약조건과 동일하게 맞춤)
  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = '제목을 입력하세요.';
    else if (form.title.trim().length > 100) newErrors.title = '제목은 100자 이내로 입력하세요.';
    if (!form.writer.trim()) newErrors.writer = '작성자를 입력하세요.';
    else if (form.writer.trim().length > 50) newErrors.writer = '작성자는 50자 이내로 입력하세요.';
    if (!form.content.trim()) newErrors.content = '내용을 입력하세요.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || !validate()) return; // 중복 제출 방지

    setSubmitting(true);
    try {
      if (isEdit) {
        await updateBoard(id, form);
        alert('수정되었습니다.');
        navigate(`/boards/${id}`, { replace: true });
      } else {
        const created = await createBoard(form);
        alert('등록되었습니다.');
        navigate(`/boards/${created.id}`, { replace: true });
      }
    } catch (err) {
      console.error(err);
      alert(`저장 중 오류가 발생했습니다.\n${err.message ?? ''}`);
      setSubmitting(false);
    }
  };

  if (loading) return <p>불러오는 중...</p>;

  return (
    <div>
      <h2>{isEdit ? '게시글 수정' : '게시글 등록'}</h2>

      <form className="board-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="title">제목</label>
          <input id="title" name="title" maxLength={100} value={form.title} onChange={handleChange} />
          {errors.title && <p className="error">{errors.title}</p>}
        </div>

        <div className="form-row">
          <label htmlFor="writer">작성자</label>
          <input
            id="writer"
            name="writer"
            maxLength={50}
            value={form.writer}
            onChange={handleChange}
            disabled={isEdit}
          />
          {errors.writer && <p className="error">{errors.writer}</p>}
        </div>

        <div className="form-row">
          <label htmlFor="content">내용</label>
          <textarea id="content" name="content" rows="12" value={form.content} onChange={handleChange} />
          {errors.content && <p className="error">{errors.content}</p>}
        </div>

        <div className="button-group">
          <button type="button" className="btn" onClick={() => navigate(-1)} disabled={submitting}>
            취소
          </button>
          <button type="submit" className="btn primary" disabled={submitting}>
            {submitting ? '저장 중...' : isEdit ? '수정' : '등록'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default BoardForm;