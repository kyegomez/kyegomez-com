import Link from 'next/link';
import Image from 'next/image';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { highlight } from 'sugar-high';
import React from 'react';
import remarkGfm from 'remark-gfm';
import { CopyButton } from './copy-button';

function Table({ data }) {
  const headers = data.headers.map((header, index) => <th key={index}>{header}</th>);
  const rows = data.rows.map((row, index) => (
    <tr key={index}>
      {row.map((cell, cellIndex) => (
        <td key={cellIndex}>{cell}</td>
      ))}
    </tr>
  ));

  return (
    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>{headers}</tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  );
}

function CustomLink(props) {
  const href = props.href;

  if (href.startsWith('/')) {
    return (
      <Link href={href} {...props}>
        {props.children}
      </Link>
    );
  }

  if (href.startsWith('#')) {
    return <a {...props} />;
  }

  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

function RoundedImage(props) {
  return (
    <div className="mdx-image">
      <Image alt={props.alt} className="w-full h-auto" {...props} />
    </div>
  );
}

const HASH_COMMENT_LANGUAGES = new Set(['python', 'py', 'bash', 'sh', 'shell', 'zsh', 'yaml', 'yml', 'toml', 'ruby', 'rb']);
const PLAIN_LANGUAGES = new Set(['text', 'txt', 'plain', 'bibtex', 'bib', 'console', 'output']);
const LANGUAGE_LABELS: Record<string, string> = {
  py: 'Python',
  python: 'Python',
  bash: 'Bash',
  sh: 'Shell',
  shell: 'Shell',
  zsh: 'Shell',
  js: 'JavaScript',
  javascript: 'JavaScript',
  ts: 'TypeScript',
  typescript: 'TypeScript',
  tsx: 'TSX',
  jsx: 'JSX',
  json: 'JSON',
  yaml: 'YAML',
  yml: 'YAML',
  toml: 'TOML',
  bibtex: 'BibTeX',
  bib: 'BibTeX',
  text: 'Text',
};

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Index of a `#` that starts a comment, ignoring ones inside quotes.
function hashCommentIndex(line: string) {
  let quote: string | null = null;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (quote) {
      if (char === '\\') i += 1;
      else if (char === quote) quote = null;
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === '#') {
      return i;
    }
  }
  return -1;
}

// sugar-high wraps each line in a span; return only what is inside it.
function highlightInline(code: string) {
  if (!code) return '';
  return highlight(code)
    .replace(/^<span class="sh__line">/, '')
    .replace(/<\/span>$/, '');
}

function renderLines(code: string, language: string) {
  let lines: string[];

  if (PLAIN_LANGUAGES.has(language)) {
    lines = code.split('\n').map(escapeHtml);
  } else if (HASH_COMMENT_LANGUAGES.has(language)) {
    // sugar-high only understands JS-style comments, so split `#` comments off first.
    lines = code.split('\n').map((line) => {
      const index = hashCommentIndex(line);
      if (index === -1) return highlightInline(line);
      const comment = `<span class="sh__token--comment">${escapeHtml(line.slice(index))}</span>`;
      return highlightInline(line.slice(0, index)) + comment;
    });
  } else {
    lines = highlight(code)
      .split('\n')
      .map((line) => line.replace(/^<span class="sh__line">/, '').replace(/<\/span>$/, ''));
  }

  // Lines are block elements, so they are joined without newline characters.
  return lines.map((line) => `<span class="code-line">${line}</span>`).join('');
}

function Code({ children, ...props }) {
  const className = props.className ?? '';
  const isBlock = typeof className === 'string' && className.includes('language-');

  if (!isBlock) {
    return <code {...props}>{children}</code>;
  }

  const language = className.replace(/.*language-(\S+).*/, '$1').toLowerCase();
  const code = (typeof children === 'string' ? children : String(children ?? '')).replace(/\n$/, '');
  return <code dangerouslySetInnerHTML={{ __html: renderLines(code, language) }} {...props} />;
}

function slugify(str) {
  return str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/&/g, '-and-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
}

function createHeading(level) {
  const Heading = ({ children }) => {
    const slug = slugify(children);

    return React.createElement(
      `h${level}`,
      { id: slug, className: 'mdx-heading' },
      [
        React.createElement('span', { key: `text-${slug}` }, children),
        React.createElement(
          'a',
          {
            href: `#${slug}`,
            key: `link-${slug}`,
            className: 'anchor-link',
            'aria-label': 'Anchor link',
          },
          '#'
        ),
      ]
    );
  };

  Heading.displayName = `Heading${level}`;

  return Heading;
}

function Pre({ children, ...props }) {
  const codeProps = React.isValidElement(children) ? (children.props as { className?: string; children?: unknown }) : {};
  const match = /language-(\S+)/.exec(codeProps.className ?? '');
  const language = match ? match[1].toLowerCase() : '';
  const raw = typeof codeProps.children === 'string' ? codeProps.children.replace(/\n$/, '') : '';

  return (
    <figure className="code-block">
      <figcaption className="code-header">
        <span className="code-language">{LANGUAGE_LABELS[language] ?? (language || 'Code')}</span>
        {raw && <CopyButton text={raw} />}
      </figcaption>
      <pre {...props}>{children}</pre>
    </figure>
  );
}

function Blockquote({ children, ...props }) {
  return <blockquote {...props}>{children}</blockquote>;
}

const components = {
  h1: createHeading(1),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  h5: createHeading(5),
  h6: createHeading(6),
  Image: RoundedImage,
  a: CustomLink,
  code: Code,
  pre: Pre,
  blockquote: Blockquote,
  Table,
};

export function CustomMDX(props) {
  return (
    <MDXRemote
      {...props}
      components={{ ...components, ...(props.components || {}) }}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
        },
      }}
    />
  );
}
