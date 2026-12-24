/**
 * 페이지 이동 버튼
 * @param {{ page: number, totalPages: number, onChange: (page: number) => void, maxButtons?: number }} props
 */
function Pagination({ page, totalPages, onChange, maxButtons = 5 }) {
  if (totalPages <= 1) return null;

  // 현재 페이지를 중심으로 최대 maxButtons개만 표시
  let start = Math.max(1, page - Math.floor(maxButtons / 2));
  const end = Math.min(totalPages, start + maxButtons - 1);
  start = Math.max(1, end - maxButtons + 1);
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return (
    <div className="pagination">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)}>이전</button>
      {pages.map((p) => (
        <button key={p} className={p === page ? 'active' : ''} onClick={() => onChange(p)}>
          {p}
        </button>
      ))}
      <button disabled={page >= totalPages} onClick={() => onChange(page + 1)}>다음</button>
    </div>
  );
}

export default Pagination;