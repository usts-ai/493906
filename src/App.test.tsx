import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche CARLYPASS", () => {
  render(<App />);
  expect(screen.getAllByText(/CARLYPASS/i).length).toBeGreaterThan(0);
});
