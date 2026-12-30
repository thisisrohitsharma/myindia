"use client";
import { useState } from "react";
export default function Video({ id, title }: { id: string; title: string }) {
  const [on, set] = useState(false);
  return <div className="vid">{on ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> : <button onClick={() => { set(true); dispatchEvent(new Event("video-start")); }} aria-label={`Play: ${title}`}><b>▶</b>{title}</button>}<p className="sm"><a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener">Open on YouTube ↗</a></p></div>;
}
