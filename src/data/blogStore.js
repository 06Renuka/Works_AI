// src/data/blogStore.js
// Central data store for blog posts, using localStorage for persistence

export const INITIAL_POSTS = [
  {
    id: '1',
    title: 'Building Scalable APIs with Node.js and Express',
    slug: 'building-scalable-apis-nodejs',
    excerpt: 'A deep dive into designing RESTful APIs that can handle millions of requests with proper rate limiting, caching strategies, and horizontal scaling techniques.',
    content: `When building APIs that need to scale, architecture decisions made early on can either save you or haunt you later. In this post, I walk through the patterns I've found most effective.

## Start with the Right Foundation

The first thing I do on any new API project is settle on a clear directory structure. Controllers handle business logic, routes define endpoints, middleware handles cross-cutting concerns like auth and logging.

\`\`\`javascript
// Clean controller pattern
export const getUser = async (req, res) => {
  try {
    const user = await UserService.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
\`\`\`

## Rate Limiting is Non-Negotiable

Without rate limiting, your API is a DDoS target. I use express-rate-limit with Redis as the store so limits work across multiple instances.

## Caching Strategy

Cache at multiple layers: in-memory for hot data, Redis for shared cache across instances, CDN for static responses. The key insight is that most read-heavy endpoints can tolerate slightly stale data — and serving from cache is orders of magnitude faster.

## Horizontal Scaling

Design your API to be stateless from day one. Sessions in memory = can't scale. Use JWTs, store state in Redis or your DB, and your API becomes trivially scalable behind a load balancer.

The biggest mistake I see teams make is prematurely optimizing the wrong things. Focus on clean architecture first, measure second, optimize third.`,
    tags: ['Node.js', 'API', 'Backend', 'Performance'],
    status: 'published',
    createdAt: '2024-11-15T10:00:00Z',
    updatedAt: '2024-11-15T10:00:00Z',
    readTime: 6,
  },
  {
    id: '2',
    title: 'The Art of Component Design in React',
    slug: 'art-of-component-design-react',
    excerpt: 'How to think about component boundaries, composition patterns, and state management to build React applications that are a joy to maintain.',
    content: `After building dozens of React applications, I've developed strong opinions about what makes components maintainable versus what makes them a nightmare.

## The Single Responsibility Principle

Every component should do one thing well. If you're naming a component "UserCardWithEditModalAndDeleteConfirmation", it's doing too much. Break it down.

## Composition Over Configuration

Resist the urge to add props for every variation. Instead, design for composition:

\`\`\`jsx
// Bad: prop drilling
<Card variant="featured" hasImage showActions onEdit={fn} onDelete={fn} />

// Good: composition
<Card>
  <Card.Image src={img} />
  <Card.Body>
    <Card.Title>Title</Card.Title>
  </Card.Body>
  <Card.Actions>
    <EditButton onClick={fn} />
  </Card.Actions>
</Card>
\`\`\`

## When to Lift State

State should live at the lowest common ancestor of components that need it. Not higher, not lower. The moment you find yourself prop-drilling more than 2 levels, consider either lifting to context or restructuring your component tree.

## Custom Hooks Are Your Best Friend

Extract any logic that involves state + effects into custom hooks. They're testable in isolation, reusable across components, and dramatically simplify your component code.

The best codebase I ever worked on had one rule: components should be so simple that bugs have nowhere to hide.`,
    tags: ['React', 'Frontend', 'Architecture', 'JavaScript'],
    status: 'published',
    createdAt: '2024-12-01T09:00:00Z',
    updatedAt: '2024-12-01T09:00:00Z',
    readTime: 5,
  },
  {
    id: '3',
    title: 'PostgreSQL Query Optimization: Real World Lessons',
    slug: 'postgresql-query-optimization',
    excerpt: 'Practical techniques for diagnosing slow queries, understanding execution plans, and using indexes effectively — lessons learned from production systems.',
    content: `Nothing humbles a developer quite like watching a query that works fine in development bring a production database to its knees. Here's what I've learned.

## EXPLAIN ANALYZE is Your Best Tool

Before optimizing anything, understand what's happening:

\`\`\`sql
EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT)
SELECT u.*, p.title 
FROM users u
JOIN posts p ON p.author_id = u.id
WHERE u.created_at > NOW() - INTERVAL '30 days';
\`\`\`

Look for: Seq Scans on large tables, high row estimates vs actuals, nested loops on large datasets.

## Index Strategy

Not all indexes are equal. B-tree for equality and range queries. GIN for full-text search and JSONB. Partial indexes when you query a subset of rows frequently.

\`\`\`sql
-- Partial index: only index active users
CREATE INDEX idx_users_email_active 
ON users(email) 
WHERE deleted_at IS NULL;
\`\`\`

## The N+1 Problem

If your ORM is making one query per row, you have an N+1 problem. Use JOINs or eager loading. This is probably responsible for more slow applications than any other single issue.

## Connection Pooling

Database connections are expensive. Use PgBouncer or your ORM's built-in pooling. Tune pool size based on your workload — more isn't always better.

The most important lesson: measure before and after every change. Intuition about query performance is almost always wrong.`,
    tags: ['PostgreSQL', 'Database', 'Performance', 'SQL'],
    status: 'published',
    createdAt: '2025-01-10T11:00:00Z',
    updatedAt: '2025-01-10T11:00:00Z',
    readTime: 7,
  },
  {
    id: '4',
    title: 'CI/CD Pipelines: From Zero to Production',
    slug: 'cicd-pipelines-zero-to-production',
    excerpt: 'Setting up robust continuous integration and deployment pipelines using GitHub Actions — from running tests to deploying to production safely.',
    content: `Draft content — coming soon.`,
    tags: ['DevOps', 'CI/CD', 'GitHub Actions'],
    status: 'draft',
    createdAt: '2025-02-01T08:00:00Z',
    updatedAt: '2025-02-01T08:00:00Z',
    readTime: 8,
  },
];

const STORAGE_KEY = 'portfolio_blog_posts';

export function getPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  // Seed initial data
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_POSTS));
  return INITIAL_POSTS;
}

export function savePosts(posts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function generateSlug(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
