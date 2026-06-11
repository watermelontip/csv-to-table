import { useState, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { csvToMarkdown, csvToHTML } from './lib/converter';

const sampleCSV = `Name,Age,City,Role
Alice,25,北京,Developer
Bob,30,上海,Designer
Charlie,28,深圳,PM
Diana,35,广州,Engineer
Eve,22,杭州,Intern`;

function App() {
  const [csv, setCsv] = useState(sampleCSV);
  const [delimiter, setDelimiter] = useState(',');
  const [format, setFormat] = useState<'markdown' | 'html'>('markdown');
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    if (!csv.trim()) return '';
    return format === 'markdown' ? csvToMarkdown(csv, delimiter) : csvToHTML(csv, delimiter);
  }, [csv, delimiter, format]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }, [output]);

  const stats = useMemo(() => {
    const rows = csv.trim().split(String.fromCharCode(10)).length;
    const cols = csv.trim().split(String.fromCharCode(10))[0]?.split(delimiter).length || 0;
    return { rows, cols };
  }, [csv, delimiter]);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">CSV 转表格</h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">CSV 数据转 Markdown 表格或 HTML 表格</p>
        </div>

        {/* Controls */}
        <div className="glass-card p-4 sm:p-6 mb-6 animate-fade-in">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-dark-500">分隔符:</span>
              <div className="flex rounded-lg overflow-hidden border border-dark-200 dark:border-dark-700">
                {[',', ';', '\t'].map(d => (
                  <button key={d} onClick={() => setDelimiter(d === '\t' ? '	' : d)}
                    className={`px-3 py-2 text-xs transition-all ${delimiter === (d === '\t' ? '	' : d) ? 'bg-primary-500 text-white' : 'bg-dark-50 dark:bg-dark-900 text-dark-600 dark:text-dark-300'}`}>
                    {d === ',' ? '逗号' : d === ';' ? '分号' : 'Tab'}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-dark-500">输出:</span>
              <div className="flex rounded-lg overflow-hidden border border-dark-200 dark:border-dark-700">
                <button onClick={() => setFormat('markdown')}
                  className={`px-3 py-2 text-xs transition-all ${format === 'markdown' ? 'bg-accent-500 text-white' : 'bg-dark-50 dark:bg-dark-900 text-dark-600 dark:text-dark-300'}`}>
                  Markdown
                </button>
                <button onClick={() => setFormat('html')}
                  className={`px-3 py-2 text-xs transition-all ${format === 'html' ? 'bg-accent-500 text-white' : 'bg-dark-50 dark:bg-dark-900 text-dark-600 dark:text-dark-300'}`}>
                  HTML
                </button>
              </div>
            </div>
            <div className="flex-1" />
            <span className="text-xs text-dark-400">{stats.rows} 行 × {stats.cols} 列</span>
            <button onClick={handleCopy}
              className={`px-4 py-2 text-sm rounded-lg transition-all ${copied ? 'bg-green-500 text-white' : 'bg-primary-500 hover:bg-primary-600 text-white'}`}>
              {copied ? '✓ 已复制' : '复制结果'}
            </button>
          </div>
        </div>

        {/* Input/Output */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="glass-card p-4 sm:p-6 animate-fade-in">
            <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-3">CSV 输入</h3>
            <textarea value={csv} onChange={(e) => setCsv(e.target.value)}
              placeholder="粘贴 CSV 数据..."
              className="w-full min-h-[300px] p-4 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none resize-y font-mono text-sm leading-relaxed text-dark-800 dark:text-dark-200 placeholder-dark-400 transition-all"
              spellCheck={false} />
          </div>
          <div className="glass-card p-4 sm:p-6 animate-fade-in">
            <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-3">{format === 'markdown' ? 'Markdown' : 'HTML'} 输出</h3>
            <pre className="min-h-[300px] p-4 rounded-lg bg-dark-900 dark:bg-dark-950 border border-dark-700 dark:border-dark-800 overflow-auto text-sm font-mono text-dark-200 whitespace-pre-wrap">
              {output || '结果将在此显示'}
            </pre>
          </div>
        </div>

        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            CsvToTable — CSV 转表格工具 ·{' '}
            <a href="https://github.com/watermelontip/csv-to-table" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:text-primary-400 transition-colors">GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
export default App;