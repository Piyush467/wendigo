import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * SEOTags: A robust component that dynamically injects document.title, 
 * standard meta tags, OpenGraph/Twitter cards, and AI-specific meta tags.
 * It also intelligently parses and injects JSON-LD Schema objects.
 */
export default function SEOTags({
    title,
    description,
    canonicalUrl = '',
    openGraph = {},
    schemas = [],
    aiTags = {},
    publishedTime,
    modifiedTime
}) {
    const location = useLocation();

    useEffect(() => {
        const defaultTitle = "Brian W Damiani | Healthcare CIO Advisory | Your Healthcare CIO | Wendigo Advisors";
        const newTitle = title ? title : defaultTitle;
        document.title = newTitle;

        const baseDomain = 'https://yourhealthcarecio.com';
        const currentUrl = canonicalUrl ? `${baseDomain}${canonicalUrl}` : `${baseDomain}${location.pathname}`;

        // A helper to safely upsert meta elements
        const setMetaTag = (attrs) => {
            // Find the tag using its defining attributes
            let selector = 'meta';
            for (const [key, value] of Object.entries(attrs)) {
                if (key === 'content') continue;
                selector += `[${key}="${value}"]`;
            }

            let meta = document.querySelector(selector);
            if (!meta) {
                meta = document.createElement('meta');
                for (const [key, value] of Object.entries(attrs)) {
                    meta.setAttribute(key, value);
                }
                document.head.appendChild(meta);
            } else {
                meta.setAttribute('content', attrs.content);
            }
            return meta; // Return the meta element so we can track and remove it later
        };

        // A helper for canonical link
        let linkCanonical = document.querySelector('link[rel="canonical"]');
        if (!linkCanonical) {
            linkCanonical = document.createElement('link');
            linkCanonical.setAttribute('rel', 'canonical');
            document.head.appendChild(linkCanonical);
        }
        linkCanonical.setAttribute('href', currentUrl);

        const injectedElements = [];

        // --- Standard SEO ---
        if (description) {
            injectedElements.push(setMetaTag({ name: 'description', content: description }));
        }

        // --- Open Graph ---
        injectedElements.push(setMetaTag({ property: 'og:title', content: newTitle }));
        if (description) {
            injectedElements.push(setMetaTag({ property: 'og:description', content: description }));
        }
        injectedElements.push(setMetaTag({ property: 'og:url', content: currentUrl }));
        injectedElements.push(setMetaTag({ property: 'og:type', content: openGraph.type || 'website' }));

        if (openGraph.image) {
            injectedElements.push(setMetaTag({ property: 'og:image', content: openGraph.image.startsWith('http') ? openGraph.image : `${baseDomain}${openGraph.image}` }));
        }

        // --- Content Freshness Signals ---
        if (publishedTime) {
            injectedElements.push(setMetaTag({ property: 'article:published_time', content: publishedTime }));
        }
        if (modifiedTime) {
            injectedElements.push(setMetaTag({ property: 'article:modified_time', content: modifiedTime }));
        }

        // --- Twitter Cards ---
        injectedElements.push(setMetaTag({ name: 'twitter:card', content: 'summary_large_image' }));
        injectedElements.push(setMetaTag({ name: 'twitter:title', content: newTitle }));
        if (description) {
            injectedElements.push(setMetaTag({ name: 'twitter:description', content: description }));
        }
        if (openGraph.image) {
            injectedElements.push(setMetaTag({ name: 'twitter:image', content: openGraph.image.startsWith('http') ? openGraph.image : `${baseDomain}${openGraph.image}` }));
        }

        // --- GEO / AIO / Answer Engine Specific Tags ---
        // Injecting AI-specific meta hints as requested by generative engine optimization protocols
        const defaultAITags = {
            summary: description || "Brian W Damiani provides fractional Healthcare CIO advisory and IT leadership strategy for health plans and payers via Your Healthcare CIO and Wendigo Advisors.",
            entity: "Brian W Damiani, Your Healthcare CIO, Wendigo Advisors",
            service: "Healthcare CIO Advisory, Fractional Healthcare CIO, Healthcare IT Strategy",
            audience: "Health Plans, Payers, Healthcare Organizations"
        };

        const finalAITags = { ...defaultAITags, ...aiTags };
        for (const [key, value] of Object.entries(finalAITags)) {
            if (value) {
                injectedElements.push(setMetaTag({ name: `ai:${key}`, content: value }));
            }
        }

        // --- Generate Dynamic Breadcrumb Schema ---
        const pathSegments = location.pathname.split('/').filter(Boolean);
        const breadcrumbList = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": baseDomain
                }
            ]
        };

        let currentPath = '';
        pathSegments.forEach((segment, index) => {
            currentPath += `/${segment}`;
            breadcrumbList.itemListElement.push({
                "@type": "ListItem",
                "position": index + 2,
                "name": segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' '),
                "item": `${baseDomain}${currentPath}`
            });
        });

        const allSchemas = [...schemas, breadcrumbList];

        // --- JSON-LD Structured Data ---
        const scriptIds = [];
        allSchemas.forEach((schemaObj, index) => {
            const scriptId = `seotags-schema-${index}`;
            let scriptEl = document.getElementById(scriptId);
            if (!scriptEl) {
                scriptEl = document.createElement('script');
                scriptEl.type = 'application/ld+json';
                scriptEl.id = scriptId;
                document.head.appendChild(scriptEl);
            }
            scriptEl.innerText = JSON.stringify(schemaObj);
            scriptIds.push(scriptId);
        });

        // --- Cleanup on unmount ---
        // We only clean up the elements this instantiation injected. 
        // Title and canonical are often kept (until overridden).
        return () => {
            injectedElements.forEach(el => {
                if (document.head.contains(el)) {
                    document.head.removeChild(el);
                }
            });
            scriptIds.forEach(id => {
                const el = document.getElementById(id);
                if (el && document.head.contains(el)) {
                    document.head.removeChild(el);
                }
            });
        };
    }, [title, description, canonicalUrl, location.pathname, openGraph, schemas, aiTags, publishedTime, modifiedTime]);

    return null;
}