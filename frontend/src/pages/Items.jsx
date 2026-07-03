import React, { useEffect, useState } from 'react';
import { List } from 'react-window';
import { Link } from 'react-router-dom';
import { useData } from '../state/DataContext';
import { Button, Select, Card, CardHeader, CardTitle, CardContent, Skeleton } from '../components';

function Row({ index, style, items }) {
  const item = items[index];
  return (
    <div style={style} role="listitem">
      <div
        style={{
          padding: '6px 12px',
          borderRadius: 'var(--radius)',
          cursor: 'pointer',
          transition: 'background 0.15s',
          height: '100%',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
      >
        <Link to={'/items/' + item.id} style={{ color: 'var(--foreground)', textDecoration: 'none', display: 'block' }}>
          {item.name}
        </Link>
      </div>
    </div>
  );
}

function Items() {
  const { items, pagination, fetchItems } = useData();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  useEffect(() => {
    const controller = new AbortController();

    fetchItems({page, limit, signal: controller.signal}).catch( err=> {
      if (err.name !== 'AbortError') {
        console.error(err);
      }
    });

    return () => {
      controller.abort();
    };
  }, [fetchItems, page, limit]);

  const { totalPages, total } = pagination;

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
      <Card>
        <CardHeader>
          <CardTitle>Items</CardTitle>
        </CardHeader>
        <CardContent>
          {!items || !items.length ? (
            <div role="status" aria-label="Loading items" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="sr-only">Loading items...</span>
              {Array.from({ length: 5 }, (_, i) => (
                <Skeleton key={i} width="100%" height={20} />
              ))}
            </div>
          ) : (
            <>
              <div role="list" aria-label="Items list">
                <List
                  style={{ height: Math.min(items.length * 35, 600) }}
                  rowCount={items.length}
                  rowHeight={35}
                  rowComponent={Row}
                  rowProps={{ items }}
                />
              </div>

              <nav aria-label="Pagination" style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 16 }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(p => p - 1)}
                  disabled={page <= 1}
                  aria-label="Go to previous page"
                >
                  Previous
                </Button>

                <span aria-live="polite" style={{ fontSize: 14, color: 'var(--muted-foreground)' }}>
                  Page {page} of {totalPages} ({total} items)
                </span>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(p => p + 1)}
                  disabled={page >= totalPages}
                  aria-label="Go to next page"
                >
                  Next
                </Button>

                <label style={{ display: 'contents' }}>
                  <span className="sr-only">Items per page</span>
                  <Select
                    value={limit}
                    aria-label="Items per page"
                    onChange={e => { setLimit(Number(e.target.value)); setPage(1); }}
                  >
                    <option value={10}>10 / page</option>
                    <option value={20}>20 / page</option>
                    <option value={50}>50 / page</option>
                  </Select>
                </label>
              </nav>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default Items;
