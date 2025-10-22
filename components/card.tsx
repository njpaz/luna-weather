export default function Card({ title, body, buttonText = "View" }: { title: string, body: string, buttonText?: string }) {
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg shadow-slate-950/5">
      <div className="h-max w-full rounded px-3 py-2">
        <h6 className="font-bold text-current md:text-lg lg:text-xl">
          {title}
        </h6>
        <p className="my-1 text-slate-600">
          {body}
        </p>
      </div>
      <div className="w-full rounded px-3 pb-3 pt-1.5">
        <button className="inline-flex rounded-md border border-slate-800 bg-slate-800 px-4 py-2 text-center text-sm font-medium text-slate-50 transition-all duration-300 ease-in hover:border-slate-700 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none">
          {buttonText}
        </button>
      </div>
    </div>
  )
}
