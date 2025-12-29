import React from 'react';
import SeoPage from '../components/SeoPage';
import { CheckCircle } from 'lucide-react';

const FreelanceChecklist = () => {
    const items = [
        "Payment Terms: Is the due date clear? (Net 15/30)",
        "Scope of Work: Is the project clearly defined to avoid scope creep?",
        "Kill Fee: Do you get paid if the client cancels?",
        "Intellectual Property: Do you retain rights until paid in full?",
        "Revisions: Is there a limit on free revisions?",
        "Late Fees: Is there a penalty for late payment?"
    ];

    return (
        <SeoPage
            title="Freelance Contract Checklist"
            description="Essential checklist for freelancers to review before signing any contract. Protect your rights and get paid on time."
            h1="Freelance Contract Checklist: 6 Things to Check"
            canonical="/freelance-contract-help"
        >
            <p>Before you sign that freelancer agreement, make sure you aren't signing away your rights. Use this quick checklist to spot red flags.</p>

            <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 my-8">
                <ul className="space-y-4">
                    {items.map((item, index) => (
                        <li key={index} className="flex items-start">
                            <CheckCircle className="text-green-500 mr-3 flex-shrink-0 mt-1" />
                            <span className="text-lg text-slate-800">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <p>Need a clause explained? Use our <a href="/explain-this-contract-clause" className="text-blue-600 underline">free contract explainer tool</a>.</p>
        </SeoPage>
    );
};

export default FreelanceChecklist;
