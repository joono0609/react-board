import { useSearchParams } from 'react-router-dom';
import { useBoardList } from '../hooks/useBoardList';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import ErrorState from '../components/common/ErrorState';
import SearchBar from '../components/board/SearchBar';
import BoardItemList from '../components/board/BoardItemList';
import Pagination from '../components/board/Pagination';

function BoardListPage() {
  // 검색어·페이지는 URL에 저장 → 뒤로 가기, 새로고침, 링크 공유 시에도 유지
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const keyword = searchParams.get('keyword') || '';
  const searchType = searchParams.get('searchType') || 'title';

  const { list, totalCount, totalPages, loading, error, reload } =
    useBoardList({ keyword, searchType, page });

  return (
    <div>
      <div className="title-bar">
        <h2>게시판 목록</h2>
        <Button to="/boards/new" variant="primary">글쓰기</Button>
      </div>

      <SearchBar
        key={`${searchType}-${keyword}`} // URL이 바뀌면 검색창 입력값도 다시 맞춤
        defaultKeyword={keyword}
        defaultType={searchType}
        onSearch={(v) => setSearchParams({ ...v, page: 1 })}
      />

      <p className="total">전체 {totalCount}건</p>

      {loading ? (
        <Loading message="목록을 불러오는 중..." />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : (
        <BoardItemList
          items={list}
          emptyMessage={keyword ? `'${keyword}' 검색 결과가 없습니다.` : '게시글이 없습니다.'}
        />
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        onChange={(p) => setSearchParams({ keyword, searchType, page: p })}
      />
    </div>
  );
}

export default BoardListPage;