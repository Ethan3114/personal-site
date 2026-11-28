import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, ChevronRight, PenLine } from 'lucide-react';
import { assets, notes, profile } from '../data';

export function Notes() {
  const [active, setActive] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const note = notes.find((entry) => entry.id === active);

  async function copyName() {
    await navigator.clipboard.writeText(profile.publication);
    setCopied(true);
  }

  return (
    <div className="notes-app">
      <div className="browser-address"><span/><span>ethan / notes</span><PenLine size={13}/></div>
      <div className="notes-scroll" key={active}>
        {note ? (
          <article className="note-article">
            <button className="back-link" onClick={() => setActive(null)}><ArrowLeft size={15}/>全部随笔</button>
            <span className="eyebrow">{note.label}{note.published && <> · <time dateTime={note.published.date}>{note.published.date}</time></>}</span>
            <h3>{note.title}</h3>
            {note.published?.cover && <img className="note-cover" src={assets(note.published.cover)} alt="" width={1200} height={360}/>}
            <p className="note-lead">{note.introduction}</p>
            {note.published ? (
              <div className="note-links">
                <a className="pill-button" href={note.published.url} target="_blank" rel="noopener noreferrer">阅读原文 <ArrowUpRight size={16}/></a>
                {note.published.monthlyChart && <a className="quiet-link" href={note.published.monthlyChart} target="_blank" rel="noopener noreferrer">入选热门文章月榜 <ArrowUpRight size={14}/></a>}
              </div>
            ) : (
              <>
                {note.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <div className="note-signature">Ethan<span>保持好奇，慢慢生长。</span></div>
              </>
            )}
          </article>
        ) : (
          <>
            <div className="notes-heading">
              <span className="eyebrow">WRITING & NOTES</span>
              <h3>文章与随笔</h3>
              <p>记录 AI 产品、Agent 协作与日常观察。</p>
            </div>
            <div className="note-list">
              {notes.map((entry, index) => (
                <button key={entry.id} className="note-row" onClick={() => setActive(entry.id)}>
                  <span className="note-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <span>
                    <small>{entry.category}{entry.published && <> · <time dateTime={entry.published.date}>{entry.published.date}</time></>}</small>
                    <strong>{entry.title}</strong>
                    <span>{entry.introduction}</span>
                  </span>
                  <ChevronRight size={18}/>
                </button>
              ))}
            </div>
            <div className="publication">
              <div>
                <span className="eyebrow">人人都是产品经理</span>
                <h4><a className="quiet-link" href={profile.authorPage} target="_blank" rel="noopener noreferrer">{profile.publication} <ArrowUpRight size={15}/></a></h4>
              </div>
              <button onClick={copyName}>{copied ? <Check size={15}/> : <Copy size={15}/>}<span>{copied ? '已复制公众号名称' : '复制公众号名称'}</span></button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
