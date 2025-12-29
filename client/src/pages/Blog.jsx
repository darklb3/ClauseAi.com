import React from 'react';
import SeoPage from '../components/SeoPage';
import { Link } from 'react-router-dom';

const posts = [
    {
        id: 'confusing-clauses-explained',
        title: '5 Most Confusing Contract Clauses Explained',
        excerpt: 'Indemnification, force majeure, and more. We break down the legalese.',
        date: 'Dec 28, 2024'
    },
    {
        id: 'freelancer-rights',
        title: 'Freelancer Rights: What You Need to Know',
        excerpt: 'Don\'t get exploited. Learn the basic rights every freelancer should have in their contract.',
        date: 'Dec 25, 2024'
    }
];

const Blog = () => {
    return (
        <SeoPage
            title="Contract Law Blog"
            description="Articles and guides about understanding contracts, legal clauses, and freelancer rights."
            h1="Latest Articles"
        >
            <div className="grid md:grid-cols-2 gap-6 mt-8">
                {posts.map(post => (
                    <div key={post.id} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                        <span className="text-sm text-slate-500 mb-2 block">{post.date}</span>
                        <h2 className="text-xl font-bold mb-3 text-slate-900">
                            <Link to={`/blog/${post.id}`} className="hover:text-blue-600 transition-colors">
                                {post.title}
                            </Link>
                        </h2>
                        <p className="text-slate-600 mb-4">{post.excerpt}</p>
                        <Link to={`/blog/${post.id}`} className="text-blue-600 font-semibold hover:underline">
                            Read Article &rarr;
                        </Link>
                    </div>
                ))}
            </div>
        </SeoPage>
    );
};

export default Blog;
