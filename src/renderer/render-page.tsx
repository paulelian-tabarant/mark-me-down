import { renderToStaticMarkup } from "react-dom/server";
import type { Resume } from "#resume";
import { Page } from "./page.tsx";

export function renderPage(resume: Resume): string {
  return `<!doctype html>${renderToStaticMarkup(<Page resume={resume} />)}`;
}
