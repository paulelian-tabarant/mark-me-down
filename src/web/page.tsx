import type { Resume } from "#resume";

type PageProps = { resume: Resume };

export function Page({ resume }: PageProps) {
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
