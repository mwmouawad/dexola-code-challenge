import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, Badge, Button, Skeleton } from '../components';

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:4001/api/items/' + id)
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(setItem)
      .catch(() => navigate('/'));
  }, [id, navigate]);

  return (
    <div style={{ padding: 24, maxWidth: 600, margin: '0 auto' }}>
      {!item ? (
        <Card>
          <CardHeader>
            <div role="status" aria-label="Loading item details">
              <span className="sr-only">Loading item details...</span>
              <Skeleton width="60%" height={24} />
            </div>
          </CardHeader>
          <CardContent>
            <Skeleton width="40%" height={16} />
            <div style={{ marginTop: 8 }}><Skeleton width="30%" height={16} /></div>
          </CardContent>
        </Card>
      ) : (
        <article aria-label={item.name}>
          <Card>
            <CardHeader>
              <CardTitle>{item.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <dl style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: 0 }}>
                <div>
                  <dt style={{ color: 'var(--muted-foreground)', marginRight: 8, display: 'inline' }}>Category</dt>
                  <dd style={{ display: 'inline', margin: 0 }}><Badge variant="secondary">{item.category}</Badge></dd>
                </div>
                <div>
                  <dt style={{ color: 'var(--muted-foreground)', marginRight: 8, display: 'inline' }}>Price</dt>
                  <dd style={{ display: 'inline', margin: 0, fontWeight: 600 }}>${item.price}</dd>
                </div>
              </dl>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm" onClick={() => navigate('/')} aria-label="Back to items list">
                Back
              </Button>
            </CardFooter>
          </Card>
        </article>
      )}
    </div>
  );
}

export default ItemDetail;
