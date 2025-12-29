import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import FreelanceChecklist from './pages/FreelanceChecklist';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';

function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-slate-50">
                <header className="bg-white shadow-sm sticky top-0 z-50">
                    <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                        <Link to="/" className="text-xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
                            Contract Simplifier
                        </Link>
                        <nav className="hidden md:flex space-x-6">
                            <Link to="/explain-this-contract-clause" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Tool</Link>
                            <Link to="/freelance-contract-help" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Checklist</Link>
                            <Link to="/blog" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Blog</Link>
                            <Link to="/admin" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Admin</Link>
                        </nav>
                    </div>
                </header>

                <main className="flex-grow container mx-auto px-4 py-8">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/explain-this-contract-clause" element={<Home />} />
                        <Route path="/admin/login" element={<Login />} />
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/freelance-contract-help" element={<FreelanceChecklist />} />
                        <Route path="/blog" element={<Blog />} />
                        <Route path="/blog/:id" element={<BlogPost />} />

                        {/* SEO Redirects/Aliases */}
                        <Route path="/contract-clause-explained" element={<Home />} />
                        <Route path="/what-does-this-clause-mean" element={<Home />} />
                    </Routes>
                </main>

                <footer className="bg-white border-t border-slate-200 mt-12 py-8">
                    <div className="container mx-auto px-4 text-center text-slate-500">
                        <p className="mb-2">&copy; {new Date().getFullYear()} Contract Simplifier. All rights reserved.</p>
                        <p className="text-sm">Not legal advice. For informational purposes only.</p>
                    </div>
                </footer>
            </div>
        </Router>
    );
}

export default App;
