import { describe, expect, test } from "bun:test"
import { duration } from "./duration.js"

describe("duration", () => {
  test("keeps milliseconds below one second", () => {
    expect(duration(0)).toBe("0ms")
    expect(duration(999)).toBe("999ms")
  })

  test("floors sub-minute seconds so they never round up to 60.0s", () => {
    expect(duration(1000)).toBe("1.0s")
    expect(duration(12_499)).toBe("12.4s")
    expect(duration(59_949)).toBe("59.9s")
    expect(duration(59_950)).toBe("59.9s")
    expect(duration(59_999)).toBe("59.9s")
  })

  test("switches to minute and hour formats at their boundaries", () => {
    expect(duration(60_000)).toBe("1m 0s")
    expect(duration(61_000)).toBe("1m 1s")
    expect(duration(3_599_999)).toBe("59m 59s")
    expect(duration(3_600_000)).toBe("1h 0m")
    expect(duration(3_661_000)).toBe("1h 1m")
    expect(duration(86_400_000)).toBe("1d 0h")
  })
})
