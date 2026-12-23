export function Layout({ size = 'lg', children }) {
  return (
    <div className={`layout layout--${size}`}>
      {children}
    </div>
  );
}