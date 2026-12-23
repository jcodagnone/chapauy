/**
 * Copyright 2025 The ChapaUY Authors
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import { createElement } from "react"
import { FilterableItem } from "@/components/ui/filterable-item"
import { FacetItem } from "@/components/facet-item"
import { Dimension } from "@/lib/types"

describe("filter links rel=nofollow", () => {
  it("renders FilterableItem with rel=nofollow", () => {
    const html = renderToStaticMarkup(
      createElement(FilterableItem, {
        href: "?year=2025",
        title: "Filtrar por año",
        children: "2025",
      })
    )
    expect(html).toContain('rel="nofollow"')
    expect(html).toContain('href="?year=2025"')
  })

  it("renders FacetItem link with rel=nofollow", () => {
    const html = renderToStaticMarkup(
      createElement(FacetItem, {
        facet: { value: "2025", label: "2025", count: 10, selected: false },
        selected: false,
        href: "?year=2025",
        dimension: Dimension.Year,
        totalCount: 100,
      })
    )
    expect(html).toContain('rel="nofollow"')
    expect(html).toContain('href="?year=2025"')
  })
})
