import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SeoPage from '../components/SeoPage';

const BlogPost = () => {
    const { id } = useParams();

    // In a real app, fetch from backend. Mocking for now.
    const post = {
        title: '5 Most Confusing Contract Clauses Explained',
        content: `
      <p>Contracts are full of confusing language. Here are 5 common clauses that trip people up.</p>
      <h2>1. Indemnification</h2>
      <p>This basically means you agree to pay for any damages or legal costs if something goes wrong because of your work.</p>
      <h2>2. Force Majeure</h2>
      <p>"Act of God" clause. Used to excuse performance when something unforeseeable happens (like a natural disaster).</p>
      <p>...</p>
    `,
        date: 'Dec 28, 2024'
    };

    return (
        <SeoPage
            title={post.title}
            description={`Read our detailed explanation of ${post.title}`}
            h1={post.title}
        >
            <div className="border-b border-slate-200 pb-4 mb-6">
                <span className="text-slate-500">{post.date}</span>
                <Link to="/blog" className="ml-4 text-blue-600 hover:underline">&larr; Back to Blog</Link>
            </div>

            <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </SeoPage>
    );
};

export default BlogPost;
