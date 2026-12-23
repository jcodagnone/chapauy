/**
 * Copyright 2025 The ChapaUY Authors
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect } from "vitest"
import robots from "./robots"
import { BASE_URL } from "@/lib/config"

describe("robots", () => {
  it("blocks Meta AI crawlers while preserving social link previews", () => {
    const config = robots()
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules]

    const findRule = (ua: string) => rules.find((r) => r.userAgent === ua)

    expect(findRule("meta-webindexer")).toEqual({
      userAgent: "meta-webindexer",
      disallow: "/",
    })
    expect(findRule("meta-externalagent")).toEqual({
      userAgent: "meta-externalagent",
      disallow: "/",
    })
    expect(findRule("facebookexternalhit")).toEqual({
      userAgent: "facebookexternalhit",
      allow: "/",
      disallow: "/api/",
    })
    expect(findRule("WhatsApp")).toEqual({
      userAgent: "WhatsApp",
      allow: "/",
      disallow: "/api/",
    })
  })

  it("disallows api, documents, and filtered offenses for wildcard crawlers", () => {
    const config = robots()
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules]
    const wildcard = rules.find((r) => r.userAgent === "*")

    expect(wildcard).toEqual({
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/documents", "/offenses?"],
    })
    expect(config.sitemap).toBe(`${BASE_URL}/sitemap.xml`)
  })
})
