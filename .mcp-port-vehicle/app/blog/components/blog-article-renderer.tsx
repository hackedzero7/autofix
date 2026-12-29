import React from 'react';
import { BlogPost, BlogSection } from '@/lib/blog-types';
import { AlertTriangle, Lightbulb, CheckCircle2, Quote, Sparkles, Link2 } from 'lucide-react';
import Link from 'next/link';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');
}

function parseInlineMarkdown(text: string): React.ReactNode[] {
  // Regex pattern to match **bold**, *italic*, `code`, and [link text](url)
  const regex = /(\*\*.*?\*\*|\*.*?\*|`.*?`|\[.*?\]\(.*?\))/g;
  const parts = text.split(regex);

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-bold text-primary">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && !part.startsWith('**')) {
      return (
        <em key={index} className="italic text-gray-800">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={index}
          className="bg-emerald-950/5 text-primary text-xs px-1.5 py-0.5 rounded font-mono border border-emerald-900/10"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
      const match = part.match(/\[(.*?)\]\((.*?)\)/);
      if (match) {
        const linkText = match[1];
        const linkUrl = match[2];
        const isInternal = linkUrl.startsWith('/') || linkUrl.startsWith('#');
        if (isInternal) {
          return (
            <Link
              key={index}
              href={linkUrl}
              className="text-emerald-700 hover:text-secondary font-bold underline transition-colors"
            >
              {linkText}
            </Link>
          );
        }
        return (
          <a
            key={index}
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-700 hover:text-secondary font-bold underline transition-colors"
          >
            {linkText}
          </a>
        );
      }
    }
    return part;
  });
}

function renderMarkdownContent(content: string) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let currentList: { type: 'ul' | 'ol'; items: string[] } | null = null;
  let inInternalLinks = false;
  let internalLinkItems: string[] = [];

  const flushList = (key: number) => {
    if (!currentList) return null;
    const isOrdered = currentList.type === 'ol';
    const listEl = isOrdered ? (
      <ol key={`list-${key}`} className="space-y-3 my-4">
        {currentList.items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3 text-gray-700 text-sm sm:text-base leading-relaxed">
            <span className="bg-primary/5 text-primary font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 border border-primary/10">
              {idx + 1}
            </span>
            <div>{parseInlineMarkdown(item)}</div>
          </li>
        ))}
      </ol>
    ) : (
      <ul key={`list-${key}`} className="space-y-3 my-4">
        {currentList.items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3 text-gray-700 text-sm sm:text-base leading-relaxed">
            <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
            <div>{parseInlineMarkdown(item)}</div>
          </li>
        ))}
      </ul>
    );
    currentList = null;
    return listEl;
  };

  const flushInternalLinks = (key: number) => {
    if (internalLinkItems.length === 0) return null;
    const box = (
      <div
        key={`internal-links-${key}`}
        className="my-8 bg-emerald-50/60 p-6 sm:p-8 rounded-2xl border border-emerald-200 shadow-sm"
      >
        <div className="flex items-center gap-2 text-primary font-display font-extrabold text-base mb-4">
          <Link2 className="w-5 h-5 text-secondary" />
          <span>Recommended Automotive Guides & Services</span>
        </div>
        <ul className="space-y-2.5">
          {internalLinkItems.map((linkStr, idx) => (
            <li key={idx} className="text-xs sm:text-sm text-gray-700 flex items-start gap-2">
              <span className="text-secondary font-bold">→</span>
              <div>{parseInlineMarkdown(linkStr)}</div>
            </li>
          ))}
        </ul>
      </div>
    );
    internalLinkItems = [];
    inInternalLinks = false;
    return box;
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    // Check for "Suggested Internal Links:" header
    if (trimmed.includes('Suggested Internal Links:')) {
      const listEl = flushList(index);
      if (listEl) elements.push(listEl);
      inInternalLinks = true;
      return;
    }

    if (inInternalLinks) {
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        internalLinkItems.push(trimmed.slice(2));
        return;
      }
      if (trimmed === '---' || trimmed === '') {
        return;
      }
      const box = flushInternalLinks(index);
      if (box) elements.push(box);
    }

    // Horizontal Rule
    if (trimmed === '---') {
      const listEl = flushList(index);
      if (listEl) elements.push(listEl);
      elements.push(<hr key={`hr-${index}`} className="border-emerald-900/10 my-8" />);
      return;
    }

    // Heading 2: ## ...
    if (trimmed.startsWith('## ')) {
      const listEl = flushList(index);
      if (listEl) elements.push(listEl);
      const headingText = trimmed.replace(/^##\s+/, '');
      const headingId = slugify(headingText);
      elements.push(
        <div key={`h2-${index}`} className="pt-6 border-t border-emerald-900/10 first:border-t-0">
          <h2
            id={headingId}
            className="font-display font-black text-2xl sm:text-3xl text-primary tracking-tight leading-snug mb-4"
          >
            {headingText}
          </h2>
        </div>
      );
      return;
    }

    // Heading 3: ### ...
    if (trimmed.startsWith('### ')) {
      const listEl = flushList(index);
      if (listEl) elements.push(listEl);
      const headingText = trimmed.replace(/^###\s+/, '');
      const headingId = slugify(headingText);
      elements.push(
        <div key={`h3-${index}`} className="pt-2">
          <h3
            id={headingId}
            className="font-display font-extrabold text-xl sm:text-2xl text-primary tracking-tight leading-snug mb-3"
          >
            {headingText}
          </h3>
        </div>
      );
      return;
    }

    // Unordered list item: - item or * item
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const itemText = trimmed.slice(2);
      if (!currentList || currentList.type !== 'ul') {
        const prevList = flushList(index);
        if (prevList) elements.push(prevList);
        currentList = { type: 'ul', items: [itemText] };
      } else {
        currentList.items.push(itemText);
      }
      return;
    }

    // Ordered list item: 1. item, 2. item
    const orderedMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (orderedMatch) {
      const itemText = orderedMatch[2];
      if (!currentList || currentList.type !== 'ol') {
        const prevList = flushList(index);
        if (prevList) elements.push(prevList);
        currentList = { type: 'ol', items: [itemText] };
      } else {
        currentList.items.push(itemText);
      }
      return;
    }

    // Blank line
    if (trimmed === '') {
      const listEl = flushList(index);
      if (listEl) elements.push(listEl);
      return;
    }

    // Blockquote: > ...
    if (trimmed.startsWith('> ')) {
      const listEl = flushList(index);
      if (listEl) elements.push(listEl);
      const quoteText = trimmed.slice(2);
      elements.push(
        <blockquote
          key={`quote-${index}`}
          className="bg-primary text-white p-6 sm:p-8 rounded-2xl relative my-6 italic text-base sm:text-lg leading-relaxed shadow-md"
        >
          <Quote className="w-8 h-8 text-secondary mb-3 opacity-60" />
          <p>{parseInlineMarkdown(quoteText)}</p>
        </blockquote>
      );
      return;
    }

    // Standard Paragraph
    const listEl = flushList(index);
    if (listEl) elements.push(listEl);
    elements.push(
      <p key={`p-${index}`} className="text-gray-700 leading-relaxed text-base sm:text-lg">
        {parseInlineMarkdown(trimmed)}
      </p>
    );
  });

  // Flush remaining lists or internal links at end of document
  if (currentList) {
    const listEl = flushList(lines.length);
    if (listEl) elements.push(listEl);
  }
  if (inInternalLinks) {
    const box = flushInternalLinks(lines.length);
    if (box) elements.push(box);
  }

  return elements;
}

export function BlogArticleRenderer({
  post,
  sections,
}: {
  post?: BlogPost;
  sections?: BlogSection[];
}) {
  // If markdown content string exists, render it using the structured markdown parser
  if (post?.content) {
    return (
      <div className="space-y-6 text-primary/90 leading-relaxed font-sans text-base sm:text-lg">
        {renderMarkdownContent(post.content)}
      </div>
    );
  }

  // Fallback to structured sections array if provided
  const activeSections = sections || post?.sections || [];

  return (
    <div className="space-y-8 text-primary/90 leading-relaxed font-sans text-base sm:text-lg">
      {activeSections.map((section, idx) => {
        switch (section.type) {
          case 'heading2':
            return (
              <div key={idx} className="pt-6 border-t border-emerald-900/10 first:border-t-0">
                <h2
                  id={section.id}
                  className="font-display font-black text-2xl sm:text-3xl text-primary tracking-tight leading-snug mb-4"
                >
                  {section.title}
                </h2>
                {section.text && <p className="text-gray-700 leading-relaxed">{section.text}</p>}
              </div>
            );

          case 'heading3':
            return (
              <div key={idx} className="pt-2">
                <h3
                  id={section.id}
                  className="font-display font-extrabold text-xl sm:text-2xl text-primary tracking-tight leading-snug mb-3"
                >
                  {section.title}
                </h3>
                {section.text && <p className="text-gray-700 leading-relaxed">{section.text}</p>}
              </div>
            );

          case 'paragraph':
            return (
              <p key={idx} className="text-gray-700 leading-relaxed">
                {section.text}
              </p>
            );

          case 'list':
            return (
              <ul key={idx} className="space-y-3 my-4">
                {section.items?.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-3 text-gray-700 text-sm sm:text-base">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );

          case 'callout':
            return (
              <div
                key={idx}
                className="bg-white p-6 sm:p-8 rounded-2xl border-l-4 border-secondary shadow-sm relative overflow-hidden my-6"
              >
                <div className="flex items-center gap-2.5 mb-2.5 text-primary font-display font-bold text-base">
                  <Sparkles className="w-5 h-5 text-secondary" />
                  <span>{section.title || 'Important Insight'}</span>
                </div>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  {section.text}
                </p>
              </div>
            );

          case 'warning':
            return (
              <div
                key={idx}
                className="bg-amber-50/80 p-6 sm:p-8 rounded-2xl border border-amber-200 border-l-4 border-l-amber-500 shadow-sm my-6"
              >
                <div className="flex items-center gap-2.5 mb-2.5 text-amber-900 font-display font-bold text-base">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  <span>{section.title || 'Caution'}</span>
                </div>
                <p className="text-amber-900/90 text-sm sm:text-base leading-relaxed">
                  {section.text}
                </p>
              </div>
            );

          case 'tip':
            return (
              <div
                key={idx}
                className="bg-emerald-50/80 p-6 sm:p-8 rounded-2xl border border-emerald-200 border-l-4 border-l-emerald-600 shadow-sm my-6"
              >
                <div className="flex items-center gap-2.5 mb-2.5 text-emerald-950 font-display font-bold text-base">
                  <Lightbulb className="w-5 h-5 text-emerald-600" />
                  <span>{section.title || 'Pro Tip'}</span>
                </div>
                <p className="text-emerald-900 text-sm sm:text-base leading-relaxed">
                  {section.text}
                </p>
              </div>
            );

          case 'quote':
            return (
              <blockquote
                key={idx}
                className="bg-primary text-white p-6 sm:p-8 rounded-2xl relative my-6 italic text-base sm:text-lg leading-relaxed shadow-md"
              >
                <Quote className="w-8 h-8 text-secondary mb-3 opacity-60" />
                <p>{section.text}</p>
              </blockquote>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
