import type { Resume } from "#resume";

export function Page({ resume }: { resume: Resume }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <title>{resume.name}</title>
      </head>
      <body>
        <main>
          <h1>{resume.name}</h1>
        </main>
      </body>
    </html>
  );
}
