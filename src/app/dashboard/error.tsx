"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <div className="card p-5 text-sm">This screen could not load. <button className="underline" onClick={reset}>Try again</button></div>;
}
