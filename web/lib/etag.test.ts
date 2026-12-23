/**
 * Copyright 2025 The ChapaUY Authors
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect, vi } from "vitest"
import { NextRequest } from "next/server"
import { CACHE_HEADERS, SUGGEST_CACHE_HEADERS, checkETag } from "./etag"

vi.mock("./version", () => ({
  getAppVersion: vi.fn().mockResolvedValue("abc1234-2026-01-01"),
}))

describe("etag and cache headers", () => {
  it("configures 12h shared cache with stale-while-revalidate", () => {
    expect(CACHE_HEADERS["Cache-Control"]).toBe(
      "public, max-age=300, s-maxage=43200, stale-while-revalidate=86400"
    )
    expect(SUGGEST_CACHE_HEADERS["Cache-Control"]).toBe(
      "public, max-age=600, s-maxage=43200, stale-while-revalidate=86400"
    )
  })

  it("returns 304 when If-None-Match matches the current ETag", async () => {
    const req = new NextRequest("http://localhost/api/v1/offenses", {
      headers: { "if-none-match": '"abc1234-2026-01-01"' },
    })

    const result = await checkETag(req)
    expect(result.response?.status).toBe(304)
    expect(result.response?.headers.get("etag")).toBe('"abc1234-2026-01-01"')
    expect(result.response?.headers.get("cache-control")).toBe(
      CACHE_HEADERS["Cache-Control"]
    )
  })

  it("returns cache headers and ETag when If-None-Match does not match", async () => {
    const req = new NextRequest("http://localhost/api/v1/offenses")

    const result = await checkETag(req)
    expect(result.response).toBeUndefined()
    expect(result.options?.headers).toEqual({
      ...CACHE_HEADERS,
      ETag: '"abc1234-2026-01-01"',
    })
  })
})
