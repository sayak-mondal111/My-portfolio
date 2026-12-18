import { useRef, useEffect } from 'react';
import { Bold, Italic, Underline, List, ListOrdered, RemoveFormatting } from 'lucide-react';

export function RichTextEditor({ label, value = '', onChange, placeholder }) {
  const editorRef = useRef(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value]);

  const exec = (cmd) => {
    document.execCommand(cmd, false, null);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  return (
    <div>
      {label && (
        <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">
          {label}
        </label>
      )}
      <div className="rounded-xl border border-slate-400/15 bg-[#0D1220] overflow-hidden focus-within:border-[#725CFF]">
        {/* Formatting Toolbar */}
        <div className="flex flex-wrap items-center gap-1 border-b border-slate-400/15 bg-[#080B16]/70 px-3 py-1.5">
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              exec('bold');
            }}
            title="Bold"
            className="rounded-lg p-1.5 text-[#94A3B8] hover:text-[#F5F7FF] hover:bg-white/10 transition-colors"
          >
            <Bold className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              exec('italic');
            }}
            title="Italic"
            className="rounded-lg p-1.5 text-[#94A3B8] hover:text-[#F5F7FF] hover:bg-white/10 transition-colors"
          >
            <Italic className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              exec('underline');
            }}
            title="Underline"
            className="rounded-lg p-1.5 text-[#94A3B8] hover:text-[#F5F7FF] hover:bg-white/10 transition-colors"
          >
            <Underline className="w-3.5 h-3.5" />
          </button>
          <span className="h-4 w-[1px] bg-slate-400/20 mx-1" />
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              exec('insertUnorderedList');
            }}
            title="Bullet List"
            className="rounded-lg p-1.5 text-[#94A3B8] hover:text-[#F5F7FF] hover:bg-white/10 transition-colors"
          >
            <List className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              exec('insertOrderedList');
            }}
            title="Numbered List"
            className="rounded-lg p-1.5 text-[#94A3B8] hover:text-[#F5F7FF] hover:bg-white/10 transition-colors"
          >
            <ListOrdered className="w-3.5 h-3.5" />
          </button>
          <span className="h-4 w-[1px] bg-slate-400/20 mx-1" />
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              exec('removeFormat');
            }}
            title="Clear Formatting"
            className="rounded-lg p-1.5 text-[#94A3B8] hover:text-[#F5F7FF] hover:bg-white/10 transition-colors"
          >
            <RemoveFormatting className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Editable Area */}
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={(e) => onChange(e.currentTarget.innerHTML)}
          data-placeholder={placeholder}
          className="min-h-[96px] px-4 py-2.5 text-sm text-[#F5F7FF] focus:outline-none [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
        />
      </div>
    </div>
  );
}
