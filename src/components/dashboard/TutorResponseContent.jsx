/**
 * Renders inline bold (**text**) and inline code (`code`) safely as React nodes.
 */
function renderInlineFormatting(text, keyPrefix) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return tokens.map((token, idx) => {
    const key = `${keyPrefix}-${idx}`
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={key} className="font-semibold text-slate-900">
          {token.slice(2, -2)}
        </strong>
      )
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code
          key={key}
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-indigo-700"
        >
          {token.slice(1, -1)}
        </code>
      )
    }
    return token
  })
}

/**
 * Parses Gemini's Markdown response into structured headings, lists, code blocks, and paragraphs.
 */
function TutorResponseContent({ content }) {
  const lines = String(content || '').replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (!trimmed) {
      i += 1
      continue
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const codeLines = []
      i += 1
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i += 1
      }
      i += 1
      blocks.push(
        <pre
          key={`code-${i}`}
          className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-slate-100"
        >
          <code>{codeLines.join('\n')}</code>
        </pre>
      )
      continue
    }

    // Headings (#, ##, ###)
    const headingMatch = trimmed.match(/^(#{1,3})\s+(.+)$/)
    if (headingMatch) {
      const level = headingMatch[1].length
      const headingText = headingMatch[2]
      const className =
        level === 1
          ? 'text-sm font-extrabold text-indigo-900 pt-1'
          : level === 2
            ? 'text-xs font-bold uppercase tracking-wide text-indigo-700 pt-1'
            : 'text-xs font-bold text-teal-700 pt-0.5'
      blocks.push(
        <h4 key={`h-${i}`} className={className}>
          {renderInlineFormatting(headingText, `h-${i}`)}
        </h4>
      )
      i += 1
      continue
    }

    // Unordered bullet list (- or *)
    if (/^[-*]\s+/.test(trimmed)) {
      const items = []
      const start = i
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''))
        i += 1
      }
      blocks.push(
        <ul
          key={`ul-${start}`}
          className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700"
        >
          {items.map((item, idx) => (
            <li key={`li-${start}-${idx}`}>
              {renderInlineFormatting(item, `ul-${start}-${idx}`)}
            </li>
          ))}
        </ul>
      )
      continue
    }

    // Ordered list (1. 2. ...)
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = []
      const start = i
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''))
        i += 1
      }
      blocks.push(
        <ol
          key={`ol-${start}`}
          className="list-decimal space-y-1 pl-4 text-xs leading-relaxed text-slate-700"
        >
          {items.map((item, idx) => (
            <li key={`oli-${start}-${idx}`}>
              {renderInlineFormatting(item, `ol-${start}-${idx}`)}
            </li>
          ))}
        </ol>
      )
      continue
    }

    // Paragraph (combine consecutive plain lines)
    const paraLines = []
    const start = i
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,3}\s+|[-*]\s+|\d+\.\s+|```)/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim())
      i += 1
    }
    blocks.push(
      <p
        key={`p-${start}`}
        className="text-xs leading-relaxed text-slate-700"
      >
        {renderInlineFormatting(paraLines.join(' '), `p-${start}`)}
      </p>
    )
  }

  return <div className="space-y-2.5">{blocks}</div>
}

export default TutorResponseContent
