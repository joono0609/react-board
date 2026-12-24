import { useCallback, useEffect, useRef, useState } from 'react';
import { getBoard, increaseViews } from '../api/boardApi';

/**
 * 게시글 상세 조회 훅
 * @param {string} id 게시글 번호
 * @param {{ countView?: boolean }} options true면 조회수 1 증가 (상세 화면에서만 사용)
 * @returns {{ board, loading, error, notFound, reload }}
 */
export function useBoardDetail(id, { countView = false } = {}) {
  const [board, setBoard] = useState(null);       // 상세 데이터 상태
  const [loading, setLoading] = useState(true);   // 로딩 상태
  const [error, setError] = useState(null);       // 에러 상태
  const [notFound, setNotFound] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const viewedId = useRef(null); // StrictMode에서 조회수가 2번 오르는 것 방지

  useEffect(() => {
    let ignore = false;

    const fetchBoard = async () => {
      setLoading(true);
      setError(null);
      setNotFound(false);

      // 숫자가 아닌 id(/boards/abc)는 요청하지 않고 바로 '없음' 처리
      if (!/^\d+$/.test(id ?? '')) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      try {
        if (countView && viewedId.current !== id) {
          viewedId.current = id;
          await increaseViews(id);
        }
        const data = await getBoard(id);
        if (ignore) return;
        setBoard(data);
        setNotFound(!data);
      } catch (err) {
        console.error(err);
        if (!ignore) setError('게시글을 불러오지 못했습니다.');
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchBoard();
    return () => { ignore = true; };
  }, [id, countView, reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  return { board, loading, error, notFound, reload };
}