import Button from './Button';

/**
 * 오류 표시 (onRetry를 넘기면 다시 시도 버튼 표시)
 * @param {{ message?: string, onRetry?: Function }} props
 */
function ErrorState({ message = '오류가 발생했습니다.', onRetry }) {
  return (
    <div className="state-box error-state">
      <div className="state-icon">⚠️</div>
      <p>{message}</p>
      {onRetry && <Button onClick={onRetry}>다시 시도</Button>}
    </div>
  );
}

export default ErrorState;