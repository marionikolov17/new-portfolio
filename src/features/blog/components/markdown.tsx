import ReactMarkdown, { type Components } from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import SmartLink from '@/components/ui/smart-link';
import { cn } from '@/lib/cn';
import { resolveLink } from '../utils/resolve-link';

/*
 * `node` is the syntax tree element that react-markdown passes along. It is taken
 * out of the props everywhere, because it must not reach the HTML.
 */
/* eslint-disable @typescript-eslint/no-unused-vars */
const components: Components = {
  // The post title is the page's only h1.
  h1: ({ node, ...props }) => <Heading2 {...props} />,
  h2: ({ node, ...props }) => <Heading2 {...props} />,
  h3: ({ node, ...props }) => (
    <h3 {...props} className="pt-4 text-xl font-semibold text-fg" />
  ),
  h4: ({ node, ...props }) => (
    <h4 {...props} className="pt-2 font-semibold text-fg" />
  ),
  h5: ({ node, ...props }) => (
    <h5 {...props} className="font-semibold text-fg" />
  ),
  h6: ({ node, ...props }) => (
    <h6 {...props} className="font-semibold text-fg-muted" />
  ),
  a: ({ node, href, children, ...props }) =>
    href ? (
      <SmartLink
        {...props}
        href={href}
        className="text-accent underline underline-offset-4 transition-colors duration-200 hover:text-accent-hover"
      >
        {children}
      </SmartLink>
    ) : (
      <>{children}</>
    ),
  // The image bucket arrives in milestone 4. Until then no image is allowed.
  img: ({ alt }) => (
    <span className="block rounded-xl border border-border bg-surface p-4 text-base text-fg-subtle">
      Image unavailable{alt && `: ${alt}`}
    </span>
  ),
  strong: ({ node, ...props }) => (
    <strong {...props} className="font-semibold text-fg" />
  ),
  ul: ({ node, ...props }) => (
    <ul {...props} className="list-disc space-y-3 pl-6" />
  ),
  ol: ({ node, ...props }) => (
    <ol {...props} className="list-decimal space-y-3 pl-6" />
  ),
  // Set per item, because one list can mix tasks and plain items.
  li: ({ node, className, ...props }) => (
    <li
      {...props}
      className={cn(
        'space-y-3',
        className?.includes('task-list-item') && 'list-none',
      )}
    />
  ),
  // The margin reset keeps the item's block spacing from lifting the checkbox.
  input: ({ node, ...props }) => (
    <input
      {...props}
      aria-label={props.checked ? 'Done' : 'Not done'}
      className="my-0"
    />
  ),
  blockquote: ({ node, ...props }) => (
    <blockquote
      {...props}
      className="space-y-4 border-l-2 border-border-strong pl-6 italic"
    />
  ),
  hr: () => <hr className="border-border" />,
  // Wide code and tables scroll on their own. They take focus so that this also
  // works with the keyboard.
  pre: ({ node, ...props }) => (
    <pre
      {...props}
      tabIndex={0}
      className="overflow-x-auto rounded-xl border border-border bg-surface p-4 text-sm leading-relaxed [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-sm"
    />
  ),
  code: ({ node, className, ...props }) => (
    <code
      {...props}
      className={cn(
        'rounded bg-surface-raised px-1.5 py-0.5 text-base text-fg',
        className,
      )}
    />
  ),
  table: ({ node, ...props }) => (
    <div
      role="region"
      aria-label="Table"
      tabIndex={0}
      className="overflow-x-auto"
    >
      <table {...props} className="w-full border-collapse text-base" />
    </div>
  ),
  th: ({ node, ...props }) => (
    <th
      {...props}
      className="border-b border-border-strong px-3 py-2 text-left font-semibold text-fg"
    />
  ),
  td: ({ node, ...props }) => (
    <td {...props} className="border-b border-border px-3 py-2" />
  ),
  // Only footnotes create a section.
  section: ({ node, ...props }) => (
    <section
      {...props}
      className="space-y-4 border-t border-border pt-6 text-base"
    />
  ),
};
/* eslint-enable @typescript-eslint/no-unused-vars */

function Heading2({ className, ...props }: React.ComponentProps<'h2'>) {
  return (
    <h2
      {...props}
      className={
        // The footnotes get a heading that is only meant for screen readers.
        className === 'sr-only' ? 'sr-only' : 'pt-6 text-2xl font-bold text-fg'
      }
    />
  );
}

/**
 * Renders a post for the public page and the editor preview. Follows the Markdown
 * rendering policy in docs/architecture/security.md. Raw HTML is shown as text, so
 * never add a plugin that parses it.
 */
export default function Markdown({ children }: { children: string }) {
  return (
    // Long words wrap, because SiteShell cuts off anything wider than the page.
    <div className="space-y-6 text-lg leading-relaxed break-words">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        urlTransform={(url, key) =>
          key === 'href' ? resolveLink(url) : undefined
        }
        components={components}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
