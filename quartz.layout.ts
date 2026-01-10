import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({ links: {} }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [],
  left: [
    Component.PageTitle(),
    Component.Navigation({
      links: [
        { name: "Writing", href: "./writing" },
        { name: "Bookmarks", href: "./bookmarks" },
        { name: "Notes", href: "./notes" },
      ],
    }),
  ],
  right: [],
}

// components for pages that display lists of pages (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [],
  left: [
    Component.PageTitle(),
    Component.Navigation({
      links: [
        { name: "Writing", href: "./writing" },
        { name: "Bookmarks", href: "./bookmarks" },
        { name: "Notes", href: "./notes" },
      ],
    }),
  ],
  right: [],
}
