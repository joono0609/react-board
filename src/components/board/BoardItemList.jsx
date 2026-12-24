import { Link } from 'react-router-dom';
import { formatDate } from '../../api/boardApi';
import EmptyState from '../common/EmptyState';

/**
 * 게시글 목록 테이블
 * @param {{ items: object[], showViews?: boolean, emptyMessage?: string, emptyAction?: React.ReactNode }} props
 */
function BoardItemList({ items, showViews = true, emptyMessage = '게시글이 없습니다.', emptyAction }) {
  if (items.length === 0) {
    return <EmptyState message={emptyMessage} action={emptyAction} />;
  }

  return (
    <table className="board-table">
      <thead>
        <tr>
          <th style={{ width: '10%' }}>번호</th>
          <th>제목</th>
          <th style={{ width: '15%' }}>작성자</th>
          <th style={{ width: '20%' }}>작성일</th>
          {showViews && <th style={{ width: '10%' }}>조회수</th>}
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td className="left">
              <Link to={`/boards/${item.id}`}>{item.title}</Link>
            </td>
            <td>{item.writer}</td>
            <td>{formatDate(item.created_at)}</td>
            {showViews && <td>{item.views}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BoardItemList;