export function parseCSV(csv: string, delimiter: string = ','): string[][] {
  const lines = csv.trim().split('\n');
  return lines.map(line => {
    const cells: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === delimiter && !inQuotes) {
        cells.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    cells.push(current.trim());
    return cells;
  });
}

export function csvToMarkdown(csv: string, delimiter: string = ','): string {
  const rows = parseCSV(csv, delimiter);
  if (rows.length === 0) return '';

  const cols = Math.max(...rows.map(r => r.length));

  // Normalize rows
  const normalized = rows.map(row => {
    while (row.length < cols) row.push('');
    return row;
  });

  // Calculate column widths
  const widths = Array(cols).fill(0);
  for (const row of normalized) {
    for (let i = 0; i < cols; i++) {
      widths[i] = Math.max(widths[i], row[i].length, 3);
    }
  }

  // Build table
  const header = '| ' + normalized[0].map((cell, i) => cell.padEnd(widths[i])).join(' | ') + ' |';
  const separator = '| ' + widths.map(w => '-'.repeat(w)).join(' | ') + ' |';
  const body = normalized.slice(1).map(row =>
    '| ' + row.map((cell, i) => cell.padEnd(widths[i])).join(' | ') + ' |'
  );

  return [header, separator, ...body].join('\n');
}

export function csvToHTML(csv: string, delimiter: string = ','): string {
  const rows = parseCSV(csv, delimiter);
  if (rows.length === 0) return '';

  const headerCells = rows[0].map(cell => '    <th>' + escapeHTML(cell) + '</th>').join('\n');
  const header = '<thead>\n  <tr>\n' + headerCells + '\n  </tr>\n</thead>';

  const bodyRows = rows.slice(1).map(row => {
    const cells = row.map(cell => '    <td>' + escapeHTML(cell) + '</td>').join('\n');
    return '  <tr>\n' + cells + '\n  </tr>';
  }).join('\n');

  const body = '<tbody>\n' + bodyRows + '\n</tbody>';

  return '<table>\n' + header + '\n' + body + '\n</table>';
}

function escapeHTML(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
