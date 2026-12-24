import { useCallback, useEffect, useState } from 'react';
import { getBoardList } from '../api/boardApi';

const INITIAL = { list: [], totalCount: 0, totalPages: 1 };

/**
 * 게시글 목록 조회 훅
 * @returns {{ list, totalCount, totalPages, loading, error, reload }}
 */
export function useBoardList({ keyword = '', searchType = 'title', page = 1, size = 10 } = {}) {
  const [data, setData] = useState(INITIAL);      // 목록 데이터 상태
  const [loading, setLoading] = useState(true);   // 로딩 상태
  const [error, setError] = useState(null);       // 에러 상태
  const [reloadKey, setReloadKey] = useState(0);  // 값이 바뀌면 다시 조회

  useEffect(() => {
    let ignore = false; // 늦게 도착한 이전 요청의 응답 무시

    const fetchList = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getBoardList({ keyword, searchType, page, size });
        if (!ignore) setData(result);
      } catch (err) {
        console.error(err);
        if (!ignore) setError('목록을 불러오지 못했습니다.');
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchList();
    return () => { ignore = true; };
  }, [keyword, searchType, page, size, reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  return { ...data, loading, error, reload };
}