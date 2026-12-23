import EmptyState from "../EmptyState";

export default function DataState({ loading, error, empty, emptyTitle = "Nothing here", emptyText, children }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton h-14 w-full" />
        ))}
      </div>
    );
  }
  if (error) return <EmptyState title="Something went wrong" text={error} />;
  if (empty) return <EmptyState title={emptyTitle} text={emptyText} />;
  return children;
}