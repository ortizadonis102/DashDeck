import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "DashDeck — Business Dashboard Templates | No Backend Required" },
      {
        name: "description",
        content:
          "Ready-to-run business dashboard templates for solopreneurs. Invoice tracker, expense tracker, profit calculator, and more. No backend, no subscription — download and use instantly.",
      },
      {
        name: "keywords",
        content:
          "business dashboard, invoice template, expense tracker, profit calculator, employee scheduler, inventory tracker, sales dashboard, freelancer tools, small business",
      },
      { property: "og:title", content: "DashDeck — Business Dashboards That Run in Your Browser" },
      {
        property: "og:description",
        content:
          "Nine ready-to-run dashboard templates. No backend, no database, no subscription. Just download and go.",
      },
      { property: "og:url", content: "https://dashdeck.ctonew.app" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://dashdeck.ctonew.app/screenshots/invoice-tracker.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "DashDeck — Business Dashboards That Run in Your Browser" },
      {
        name: "twitter:description",
        content:
          "Nine ready-to-run dashboard templates. No backend, no subscription. Download and go.",
      },
      { name: "twitter:image", content: "https://dashdeck.ctonew.app/screenshots/invoice-tracker.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "canonical", href: "https://dashdeck.ctonew.app" },
    ],
  }),
  notFoundComponent: () => <div>Page not found</div>,
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
