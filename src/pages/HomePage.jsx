import { useBoardList } from '../hooks/useBoardList';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import ErrorState from '../components/common/ErrorState';
import BoardItemList from '../components/board/BoardItemList';

function HomePage() {
  // 같은 훅을 size만 바꿔 재사용
  const { list, totalCount, loading, error, reload } = useBoardList({ page: 1, size: 5 });

  return (
    <div>
      <h2>Joono's 정리 마당</h2>
      <Card
        title=""
        footer={<Button to="/boards" size="sm"> 총 {totalCount} 건 전체보기</Button>}
      >
        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : (
          <BoardItemList
            items={list}
            showViews={false}
            emptyMessage="아직 등록된 글이 없습니다."
            emptyAction={<Button to="/boards/new" variant="primary">첫 글 쓰기</Button>}
          />
        )}
      </Card>
    </div>
  );
}

export default HomePage;