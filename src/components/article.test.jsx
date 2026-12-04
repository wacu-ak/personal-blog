// @vitest-environment jsdom


import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { describe, it, expect } from "vitest";
import Article from "./Article";

describe("Article component", () => {
  it("displays the article title, date and preview", () => {
    render(
      <Article
        title="My First Blog Post"
        date="December 4, 2026"
        preview="This is my first article."
      />
    );

    expect(screen.getByRole("heading", { name: "My First Blog Post" })).toBeInTheDocument();
    expect(screen.getByText("December 4, 2026")).toBeInTheDocument();
    expect(screen.getByText("This is my first article.")).toBeInTheDocument();
  });
});
