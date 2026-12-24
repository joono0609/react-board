import { Link } from 'react-router-dom';

/**
 * 버튼 (to를 넘기면 링크로 동작)
 * @param {{ variant?: 'default'|'primary'|'danger', size?: 'sm'|'md', to?: string, type?: string }} props
 */
function Button({ variant = 'default', size = 'md', to, type = 'button', className = '', children, ...rest }) {
  const classes = `btn btn-${variant} btn-${size} ${className}`.trim();

  if (to) {
    return <Link to={to} className={classes}>{children}</Link>;
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}

export default Button;