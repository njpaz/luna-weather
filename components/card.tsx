import { Button } from '@react-navigation/elements';

export default function Card({ title, body, buttonText = "View", onPress }: { title: string, body: string, buttonText?: string, onPress?: () => void }) {
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-lg bg-white dark:bg-gray-800">
      <div className="h-max w-full rounded px-3 py-2">
        <h6 className="font-bold md:text-lg lg:text-xl text-gray-900 dark:text-white">
          {title}
        </h6>
        <p className="my-1 text-gray-500 dark:text-gray-400">
          {body}
        </p>
      </div>

      <div className="w-full rounded px-3 pb-3 pt-1.5">
        <Button onPress={onPress} className="inline-flex rounded-md border border-slate-600 bg-slate-600 px-4 py-2 text-center text-sm font-medium text-slate-50 transition-all duration-300 ease-in hover:border-slate-700 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none">
          {buttonText}
        </Button>
      </div>
    </div>
  )
}
