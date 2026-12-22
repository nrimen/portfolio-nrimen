import { createContext, useContext } from "react";
import CONTENT from "./content.js";

export const LangContext = createContext({ C: CONTENT, d: CONTENT.en, lang: "en" });
export const useC = () => useContext(LangContext);
