// Side-by-side before/after evidence, used on the client's job-review page.
export function BeforeAfterCompare({ beforeUrl, afterUrl }: { beforeUrl?: string; afterUrl?: string }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div>
        <p className="text-xs font-semibold text-slate uppercase tracking-wide mb-1.5">Before</p>
        <div className="aspect-square rounded-xl border border-line bg-slate-50 overflow-hidden flex items-center justify-center">
          {beforeUrl ? <img src={beforeUrl} alt="Before" className="w-full h-full object-cover" /> : <p className="text-xs text-slate">No photo provided</p>}
        </div>
      </div>
      <div>
        <p className="text-xs font-semibold text-slate uppercase tracking-wide mb-1.5">After</p>
        <div className="aspect-square rounded-xl border border-line bg-slate-50 overflow-hidden flex items-center justify-center">
          {afterUrl ? <img src={afterUrl} alt="After" className="w-full h-full object-cover" /> : <p className="text-xs text-slate">Waiting for artisan upload</p>}
        </div>
      </div>
    </div>
  )
}