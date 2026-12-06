import userEvent from "@testing-library/user-event";
import { test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";

import { HomePage } from "./HomePage";
import { renderApp } from "../../../tests/utils/renderApp";

// Isolated render: HomePage only needs a router context for its <Link>s
function renderHome() {
  return render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );
}

test("renders the hero title as a level 2 heading", () => {
  renderHome();

  expect(
    screen.getByRole("heading", { level: 2, name: /fakestore's home/i }),
  ).toBeInTheDocument();
});

test("renders the hero caption inside the figure", () => {
  renderHome();

  const figure = screen.getByRole("figure");
  expect(within(figure).getByText("Discover yourself.")).toBeInTheDocument();
});

test("the hero image has descriptive alt text", () => {
  renderHome();

  expect(
    screen.getByRole("img", { name: /woman wearing a red dress/i }),
  ).toBeInTheDocument();
});

test("renders the overlay tagline", () => {
  renderHome();

  expect(screen.getByText(/something for every occasion/i)).toBeInTheDocument();
});

test.each([
  { name: /explore our catalogue/i, href: "/shop" },
  { name: /check your cart/i, href: "/checkout" },
])("the $name overlay link points to $href", ({ name, href }) => {
  renderHome();

  expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
});

// Integrated render: confirms the links work inside the real route tree
test.each([
  { link: /explore our catalogue/i, path: "/shop", heading: /fakestore's shop/i },
  { link: /check your cart/i, path: "/checkout", heading: /checkout/i },
])("clicking $link on the home page goes to $path", async ({ link, path, heading }) => {
  const user = userEvent.setup();
  const router = await renderApp("/");

  await user.click(screen.getByRole("link", { name: link }));

  expect(router.state.location.pathname).toBe(path);
  expect(await screen.findByRole("heading", { name: heading })).toBeInTheDocument();
});