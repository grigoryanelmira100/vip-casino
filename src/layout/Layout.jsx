export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col font-inter">
      <main className="flex-1">{children}</main>
    </div>
  );
}
