import { useState } from 'react';

const EMPTY_FORM = { title: '', writer: '', content: '' };

/** 유효성 검사 (상태와 무관한 순수 함수, DB 제약조건과 동일) */
export function validateBoard(form) {
  const errors = {};
  if (!form.title.trim()) errors.title = '제목을 입력하세요.';
  else if (form.title.trim().length > 100) errors.title = '제목은 100자 이내로 입력하세요.';
  if (!form.writer.trim()) errors.writer = '작성자를 입력하세요.';
  else if (form.writer.trim().length > 50) errors.writer = '작성자는 50자 이내로 입력하세요.';
  if (!form.content.trim()) errors.content = '내용을 입력하세요.';
  return errors;
}

/**
 * 게시글 폼 상태 관리 훅
 * @param {object} initialValues 초기값 (수정 시 기존 글)
 * @param {(form) => Promise<void>} onSubmit 검증 통과 시 실행할 저장 함수
 */
export function useBoardForm(initialValues, onSubmit) {
  const [form, setForm] = useState({                // 폼 입력 상태
    title: initialValues?.title ?? EMPTY_FORM.title,
    writer: initialValues?.writer ?? EMPTY_FORM.writer,
    content: initialValues?.content ?? EMPTY_FORM.content,
  });
  const [errors, setErrors] = useState({});         // 입력값 오류 상태
  const [submitting, setSubmitting] = useState(false); // 저장 중(로딩) 상태
  const [submitError, setSubmitError] = useState(null); // 저장 실패(에러) 상태

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return; // 중복 제출 방지

    const newErrors = validateBoard(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit(form);
    } catch (err) {
      console.error(err);
      setSubmitError(`저장 중 오류가 발생했습니다. ${err.message ?? ''}`);
    } finally {
      setSubmitting(false);
    }
  };

  return { form, errors, submitting, submitError, handleChange, handleSubmit };
}