import { useLocation } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';

function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <div className="not-found">
      <h2>404 Not Found</h2>
      <EmptyState
        icon="🚫"
        message={`'${pathname}' 페이지를 찾을 수 없습니다.`}
        action={
          <div className="button-group center">
            <Button to="/" variant="primary">홈으로</Button>
            <Button to="/boards">게시판으로</Button>
          </div>
        }
      />
    </div>
  );
}

export default NotFoundPage;