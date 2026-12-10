import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("pages", () => {
  test("home page returns 200 and shows 'Work in Progress'", async () => {
    const response = await fetch(baseUrl);

    expect(response.status).toBe(200);
    expect(await response.text()).toContain("Work in Progress");
  });

  test("non-existent address returns 404", async () => {
    const response = await fetch(`${baseUrl}/this-page-does-not-exist`);

    expect(response.status).toBe(404);
  });
});
