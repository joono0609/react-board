/**
 * 로딩 표시
 * @param {{ message?: string }} props
 */
function Loading({ message = '불러오는 중...' }) {
  return (
    <div className="state-box">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}

export default Loading;