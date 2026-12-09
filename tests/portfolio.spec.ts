import { readFile } from "node:fs/promises";
import { join } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { portfolio } from "../data/portfolio";
import { categories, projects } from "../data/projects";

test("orden de secciones, navegación, filtros y casos de estudio", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Jesús Martínez López.");
  await expect(page.locator("main > section")).toHaveCount(8);
  expect(await page.locator("main > section").evaluateAll((sections) => sections.map((section) => section.id))).toEqual([
    "inicio", "especialidades", "proyectos", "sobre-mi", "stack", "experiencia", "formacion", "contacto",
  ]);
  await page.getByRole("link", { name: "Descubre mi trabajo" }).click();
  await expect(page).toHaveURL(/#proyectos$/);
  await expect(page.getByRole("navigation", { name: "Navegación principal" }).getByText("Proyectos")).toHaveAttribute("aria-current", "location");
  const cards = page.locator("#resultados-proyectos article");
  await expect(cards).toHaveCount(5);
  for (const category of categories) {
    const filter = page.getByRole("button", { name: category, exact: true });
    await filter.click();
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    await expect(cards).toHaveCount(1);
    await expect(cards.getByRole("heading")).toHaveText(projects.find((project) => project.category === category)!.shortName);
  }
  await page.getByRole("button", { name: "Todos" }).click();
  await expect(cards).toHaveCount(5);
  await page.getByRole("link", { name: "Ver proyecto: Proxifix" }).click();
  for (const [index, project] of projects.entries()) {
    await expect(page).toHaveURL(new RegExp(`/proyectos/${project.slug}$`));
    await expect(page).toHaveTitle(`${project.name} | ${portfolio.name}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(`${project.name}.`);
    await expect(page.getByRole("heading", { name: "Arquitectura técnica" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Funcionalidades principales" })).toBeVisible();
    if (process.env.PORTFOLIO_SCREENSHOTS && index > 0) {
      await page.screenshot({ path: join(process.env.PORTFOLIO_SCREENSHOTS, `caso-${project.slug}.png`), fullPage: true, animations: "disabled" });
    }
    if (index < projects.length - 1) await page.getByRole("link", { name: /Siguiente proyecto/ }).click();
  }
  await page.getByRole("link", { name: "Volver a proyectos" }).click();
  await expect(page).toHaveURL(/\/#proyectos$/);
  expect(errors).toEqual([]);
});

test("descarga del CV, portapapeles y destinos de contacto", async ({ page, context, request }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const downloadEvent = page.waitForEvent("download");
  await page.getByRole("link", { name: "Descargar CV" }).first().click();
  const download = await downloadEvent;
  expect(download.suggestedFilename()).toBe("CV_Jesus_Martinez_Lopez.pdf");
  const received = await readFile(await download.path());
  expect(received.equals(await readFile(join(process.cwd(), "public", portfolio.cv)))).toBe(true);
  expect((await request.get(portfolio.cv)).headers()["content-type"]).toContain("application/pdf");
  await page.getByRole("link", { name: "Hablemos" }).first().click();
  await expect(page).toHaveURL(/#contacto$/);
  await page.getByRole("button", { name: "Copiar email" }).click();
  await expect(page.getByRole("status")).toHaveText("Dirección de correo copiada al portapapeles.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(portfolio.email);
  await expect(page.getByRole("link", { name: "Enviar email", exact: true }).last()).toHaveAttribute("href", `mailto:${portfolio.email}`);
  for (const name of ["GitHub", "LinkedIn"] as const) {
    const link = page.getByRole("link", { name }).first();
    await expect(link).toHaveAttribute("href", name === "GitHub" ? portfolio.socials.github : portfolio.socials.linkedin);
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
  await expect(page.getByRole("link", { name: "Visitar Proxifix" })).toHaveAttribute("href", projects[0].url!);
});

test("teclado, menú móvil y preferencia de movimiento reducido", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Saltar al contenido" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const open = page.getByRole("button", { name: "Abrir menú" });
  await open.focus();
  await page.keyboard.press("Enter");
  const close = page.getByRole("button", { name: "Cerrar menú" });
  await expect(close).toHaveAttribute("aria-expanded", "true");
  const nav = page.getByRole("navigation", { name: "Navegación móvil" });
  await expect(nav.getByText("Sobre mí")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(nav.getByText("Proyectos")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await nav.getByText("Stack", { exact: true }).click();
  await expect(page).toHaveURL(/#stack$/);
  await expect(open).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#stack")).toBeFocused();
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await expect(page.getByRole("button", { name: "Pausar animaciones" })).toBeHidden();
  await expect(page.locator(".network-card").first()).toHaveCSS("animation-name", "none");
});

test("pausa explícita de animaciones", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Pausar animaciones" });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".marquee-track")).toHaveCSS("animation-play-state", "paused");
  await toggle.click();
  await page.mouse.move(1, 1);
  await expect(page.locator(".marquee-track")).toHaveCSS("animation-play-state", "running");
});

for (const width of [320, 375, 390, 768, 1024, 1280, 1440, 1920]) {
  test(`diseño adaptable a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 760 ? 844 : 980 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBe(dimensions.viewport);
    await expect(page.locator(".network")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    if (process.env.PORTFOLIO_SCREENSHOTS) {
      await page.screenshot({ path: join(process.env.PORTFOLIO_SCREENSHOTS, `portfolio-${width}.png`), fullPage: true });
    }
  });
}

for (const width of [390, 1440]) {
  test(`análisis axe WCAG AA y caso de estudio a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 920 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const scan = () => new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect((await scan()).violations).toEqual([]);
    await page.goto("/proyectos/proxifix");
    expect((await scan()).violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    if (process.env.PORTFOLIO_SCREENSHOTS) {
      await page.screenshot({ path: join(process.env.PORTFOLIO_SCREENSHOTS, `proxifix-${width}.png`), fullPage: true });
    }
  });
}

test("metadata, JSON-LD, imagen social y rutas inexistentes", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(`${portfolio.name} | ${portfolio.title}`);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", portfolio.seoDescription);
  expect(await page.locator('script[type="application/ld+json"]').textContent()).toContain('"@type":"Person"');
  for (const path of ["/robots.txt", "/sitemap.xml", "/icon.svg", "/opengraph-image"]) {
    expect((await request.get(path)).ok(), path).toBe(true);
  }
  if (process.env.SITE_URL) {
    const origin = new URL(process.env.SITE_URL);
    await expect(page.locator('link[rel="canonical"]')).toHaveJSProperty("href", origin.href);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", new URL("/opengraph-image", origin).href);
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const project of projects) expect(sitemap).toContain(new URL(`/proyectos/${project.slug}`, origin).href);
    await page.goto("/proyectos/proxifix");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new URL("/proyectos/proxifix", origin).href);
  }
  const missing = await page.goto("/proyectos/no-existe");
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Página no encontrada." })).toBeVisible();
});
