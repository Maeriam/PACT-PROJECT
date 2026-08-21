import { Sparkles } from 'lucide-react'

// Placeholder for the sidebar during chat/agreement review. FairQuote (the
// AI-estimated materials price range) isn't built for this hackathon — this
// keeps a visible spot for it and a stand-in materials line so the price
// breakdown still makes sense in the Contract/Wallet pages.
export function FairQuoteSidebarNote({ materialsEstimate }: { materialsEstimate?: number }) {
  return (
    <div className="border border-line rounded-xl p-4 bg-white">
      <div className="flex items-center gap-1.5 mb-1">
        <Sparkles size={14} className="text-primary" />
        <p className="text-xs font-semibold text-ink">FairQuote</p>
        <span className="ml-auto text-[10px] font-semibold text-slate bg-slate-100 px-2 py-0.5 rounded-full">Coming soon</span>
      </div>
      <p className="text-xs text-slate leading-relaxed">
        Estimated material price ranges will appear here to help both sides negotiate with more context.
      </p>
      {materialsEstimate !== undefined && (
        <p className="text-xs text-ink font-medium mt-2">
          Materials (placeholder): ₦{materialsEstimate.toLocaleString()}
        </p>
      )}
    </div>
  )
}