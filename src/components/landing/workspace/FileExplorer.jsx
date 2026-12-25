import { useState } from 'react'
import { ChevronRight, FileCode, FileText } from 'lucide-react'
import { cx } from '../../../lib/format'

/** Groups flat file paths into top-level files and folders, keeping their order. */
function groupFiles(files) {
  const groups = []
  const folders = new Map()

  for (const file of files) {
    const slash = file.path.indexOf('/')
    if (slash === -1) {
      groups.push({ type: 'file', file })
      continue
    }
    const folderName = file.path.slice(0, slash)
    if (!folders.has(folderName)) {
      const folder = { type: 'folder', name: folderName, files: [] }
      folders.set(folderName, folder)
      groups.push(folder)
    }
    folders.get(folderName).files.push(file)
  }
  return groups
}

const fileName = (path) => path.split('/').pop()

function FileIcon({ language }) {
  const Icon = language === 'python' || language === 'javascript' ? FileCode : FileText
  return <Icon aria-hidden="true" size={15} className="shrink-0 text-grey-500" />
}

function FileButton({ file, active, depth, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(file.path)}
      aria-current={active ? 'true' : undefined}
      className={cx(
        'flex w-full items-center gap-2 rounded-md py-1.5 pr-2 text-left font-mono text-[0.8rem] transition-colors',
        depth ? 'pl-7' : 'pl-2',
        active ? 'bg-white/10 text-white' : 'text-grey hover:bg-white/5 hover:text-grey-100',
      )}
    >
      <FileIcon language={file.language} />
      <span className="truncate">{fileName(file.path)}</span>
      {file.gitStatus === 'untracked' && (
        <span className="ml-auto font-semibold text-navy-300" title="Untracked: a new file not yet committed">
          U<span className="sr-only"> (untracked)</span>
        </span>
      )}
    </button>
  )
}

function Folder({ folder, activePath, onSelect }) {
  const [open, setOpen] = useState(true)
  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center gap-1.5 rounded-md py-1.5 pl-1 text-left font-mono text-[0.8rem] text-grey-100 hover:bg-white/5"
      >
        <ChevronRight aria-hidden="true" size={14} className={cx('shrink-0 transition-transform', open && 'rotate-90')} />
        {folder.name}/
      </button>
      {open && (
        <ul>
          {folder.files.map((file) => (
            <li key={file.path}>
              <FileButton file={file} depth={1} active={file.path === activePath} onSelect={onSelect} />
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

/** Tree of the example repository's files. */
export default function FileExplorer({ repository, files, activePath, onSelect }) {
  return (
    <nav aria-label="Example repository files" className="h-full overflow-y-auto p-2">
      <p className="px-2 pt-1 pb-2 font-mono text-[0.68rem] font-semibold tracking-[0.14em] text-grey-500 uppercase">
        {repository}
      </p>
      <ul className="space-y-0.5">
        {groupFiles(files).map((item) =>
          item.type === 'folder' ? (
            <Folder key={item.name} folder={item} activePath={activePath} onSelect={onSelect} />
          ) : (
            <li key={item.file.path}>
              <FileButton file={item.file} depth={0} active={item.file.path === activePath} onSelect={onSelect} />
            </li>
          ),
        )}
      </ul>
    </nav>
  )
}

/** Compact horizontal file switcher used on narrow screens. */
export function FileTabs({ files, activePath, onSelect }) {
  return (
    <nav aria-label="Example repository files" className="overflow-x-auto border-b border-white/10 sm:hidden">
      <ul className="flex w-max gap-1 p-1.5">
        {files.map((file) => (
          <li key={file.path}>
            <button
              type="button"
              onClick={() => onSelect(file.path)}
              aria-current={file.path === activePath ? 'true' : undefined}
              className={cx(
                'rounded-md px-2.5 py-1.5 font-mono text-xs whitespace-nowrap transition-colors',
                file.path === activePath ? 'bg-white/10 text-white' : 'text-grey hover:text-grey-100',
              )}
            >
              {file.path}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
