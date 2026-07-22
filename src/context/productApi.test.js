import { describe, expect, it } from "vitest";
import {
  fallbackProducts,
  getFallbackProducts,
  normalizeProductResponse,
  normalizeSingleProductResponse,
} from "./productApi";

describe("product API response helpers", () => {
  it("returns an array when the API returns a direct product array", () => {
    const payload = [{ id: 1, name: "Demo Product" }];

    expect(normalizeProductResponse(payload)).toEqual(payload);
  });

  it("returns an array when the API returns a wrapped data object", () => {
    const payload = { status: "success", data: [{ id: 1, name: "Demo Product" }] };

    expect(normalizeProductResponse(payload)).toEqual(payload.data);
  });

  it("returns an array when the API returns a products property", () => {
    const payload = { products: [{ id: 1, name: "Demo Product" }] };

    expect(normalizeProductResponse(payload)).toEqual(payload.products);
  });

  it("returns a single product object from a wrapped response", () => {
    const payload = { status: "success", data: { id: 1, name: "Demo Product" } };

    expect(normalizeSingleProductResponse(payload)).toEqual(payload.data);
  });

  it("returns bundled fallback products when the API response is empty", () => {
    expect(getFallbackProducts()).toEqual(fallbackProducts);
  });
});