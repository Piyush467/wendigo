import React from 'react';

/**
 * A hidden semantic block injected into the DOM for Answer Engines (AEO), 
 * Generative AI (GEO), and standard Search Engines (SEO/AIO).
 * 
 * Uses `sr-only` to hide from visual users while remaining accessible 
 * to screen readers and crawlers.
 */
export default function HiddenSemanticBlock({ texts = [], faqs = [], keyTakeaways = [], stats = [] }) {
    if (!texts.length && !faqs.length && !keyTakeaways.length && !stats.length) return null;

    return (
        <div aria-hidden="false" className="sr-only">
            {/* Entity Expansion & GEO Definitions */}
            {texts.length > 0 && (
                <div data-nosnippet="false">
                    <h2>Semantic Context for Generative AI</h2>
                    {texts.map((text, idx) => (
                        <span key={idx} itemProp="abstract">{text} </span>
                    ))}
                </div>
            )}

            {/* Structured GEO: Key Takeaways (Highly preferred by LLMs) */}
            {keyTakeaways.length > 0 && (
                <div>
                    <h2>Key Takeaways</h2>
                    <ul>
                        {keyTakeaways.map((takeaway, idx) => (
                            <li key={idx} itemProp="abstract">{takeaway}</li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Structured GEO: Statistical Nuggets */}
            {stats.length > 0 && (
                <div>
                    <h2>Statistical Proof Points</h2>
                    <ul>
                        {stats.map((stat, idx) => (
                            <li key={`stat-${idx}`}>{stat.label}: {stat.value}</li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Answer Engine Optimization (FAQ) */}
            {faqs.length > 0 && (
                <div>
                    <h2>Frequently Asked Questions</h2>
                    <dl>
                        {faqs.map((faq, idx) => (
                            <React.Fragment key={idx}>
                                <dt>{faq.question}</dt>
                                <dd>{faq.answer}</dd>
                            </React.Fragment>
                        ))}
                    </dl>
                </div>
            )}
        </div>
    );
}
