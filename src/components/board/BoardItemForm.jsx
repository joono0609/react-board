import { useBoardForm } from '../../hooks/useBoardForm';
import Input from '../common/Input';
import Button from '../common/Button';

/**
 * 게시글 등록/수정 공용 폼
 * @param {{ mode?: 'create'|'edit', initialValues?: object,
 *           onSubmit: (form) => Promise<void>, onCancel: Function }} props
 */
function BoardItemForm({ mode = 'create', initialValues, onSubmit, onCancel }) {
  const isEdit = mode === 'edit';
  const { form, errors, submitting, submitError, handleChange, handleSubmit } =
    useBoardForm(initialValues, onSubmit);

  return (
    <form className="board-form" onSubmit={handleSubmit} noValidate>
      <Input label="제목" name="title" value={form.title} onChange={handleChange}
             error={errors.title} maxLength={100} />

      <Input label="작성자" name="writer" value={form.writer} onChange={handleChange}
             error={errors.writer} maxLength={50} disabled={isEdit} />

      <Input label="내용" name="content" value={form.content} onChange={handleChange}
             error={errors.content} multiline rows={12} />

      {submitError && <div className="error-box">{submitError}</div>}

      <div className="button-group">
        <Button onClick={onCancel} disabled={submitting}>취소</Button>
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? '저장 중...' : isEdit ? '수정' : '등록'}
        </Button>
      </div>
    </form>
  );
}

export default BoardItemForm;