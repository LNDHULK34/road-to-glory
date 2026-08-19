const KEYWORDS = new Set([
  "break",
  "case",
  "catch",
  "class",
  "const",
  "continue",
  "debugger",
  "default",
  "delete",
  "do",
  "else",
  "export",
  "extends",
  "false",
  "finally",
  "for",
  "function",
  "if",
  "import",
  "in",
  "instanceof",
  "let",
  "new",
  "null",
  "return",
  "static",
  "super",
  "switch",
  "this",
  "throw",
  "true",
  "try",
  "typeof",
  "undefined",
  "var",
  "void",
  "while",
  "with",
  "yield",
  "await",
  "async",
  "of",
  "from",
  "as",
  "get",
  "set",
]);

export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function highlight(src) {
  const s = String(src);
  let i = 0;
  let out = "";

  const take = (n) => {
    const chunk = s.slice(i, i + n);
    i += n;
    return chunk;
  };

  while (i < s.length) {
    const ch = s[i];
    const two = s.slice(i, i + 2);

    if (two === "//") {
      const end = s.indexOf("\n", i);
      const comment = end === -1 ? s.slice(i) : s.slice(i, end);
      out += `<span class="tok-c">${escapeHtml(comment)}</span>`;
      i += comment.length;
      continue;
    }

    if (two === "/*") {
      const end = s.indexOf("*/", i + 2);
      const comment = end === -1 ? s.slice(i) : s.slice(i, end + 2);
      out += `<span class="tok-c">${escapeHtml(comment)}</span>`;
      i += comment.length;
      continue;
    }

    if (ch === "'" || ch === '"' || ch === "`") {
      const quote = ch;
      let j = i + 1;
      let buf = ch;
      while (j < s.length) {
        const c = s[j];
        buf += c;
        if (c === "\\" && j + 1 < s.length) {
          buf += s[j + 1];
          j += 2;
          continue;
        }
        if (c === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      out += `<span class="tok-s">${escapeHtml(buf)}</span>`;
      i = j;
      continue;
    }

    if (/[0-9]/.test(ch) || (ch === "." && /[0-9]/.test(s[i + 1] || ""))) {
      let j = i;
      while (j < s.length && /[0-9a-fxob_.]/i.test(s[j])) j += 1;
      out += `<span class="tok-n">${escapeHtml(s.slice(i, j))}</span>`;
      i = j;
      continue;
    }

    if (/[A-Za-z_$]/.test(ch)) {
      let j = i + 1;
      while (j < s.length && /[A-Za-z0-9_$]/.test(s[j])) j += 1;
      const word = s.slice(i, j);
      if (KEYWORDS.has(word)) {
        out += `<span class="tok-k">${escapeHtml(word)}</span>`;
      } else {
        const nextNonSpace = s.slice(j).match(/^\s*/)?.[0].length ?? 0;
        const after = s[j + nextNonSpace];
        if (after === "(") {
          out += `<span class="tok-f">${escapeHtml(word)}</span>`;
        } else {
          out += escapeHtml(word);
        }
      }
      i = j;
      continue;
    }

    out += escapeHtml(take(1));
  }

  return out;
}

export function lineNumbers(src) {
  const count = String(src).split("\n").length;
  return Array.from({ length: count }, (_, i) => i + 1).join("\n");
}
