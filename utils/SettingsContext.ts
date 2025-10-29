import { SettingsType } from "@/constants/types";
import { createContext } from "react";

export const SettingsContext = createContext<SettingsType | null>(null);
