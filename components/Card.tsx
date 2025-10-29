import { useColorScheme } from "@/hooks/use-color-scheme";
import { Button } from "react-native-paper";

export default function Card({ title, body, buttonText = "View", onPress }: { title: string, body: string, buttonText?: string, onPress?: () => void }) {
  const colorScheme = useColorScheme();

  return (
    <div className="w-full max-w-xs overflow-hidden rounded-lg bg-white dark:bg-gray-800">
      <div className="h-max w-full rounded px-3 py-2">
        <h6 className="font-bold md:text-lg lg:text-xl text-gray-900 dark:text-white">
          {title}
        </h6>
        <p className="my-1 text-gray-500 dark:text-gray-300">
          {body}
        </p>
      </div>

      <div className="w-full rounded px-3 pb-3 pt-1.5">
        <Button textColor={colorScheme === "dark" ? "white" : "black"} onPress={onPress}>
          {buttonText}
        </Button>
      </div>
    </div>
  )
}
