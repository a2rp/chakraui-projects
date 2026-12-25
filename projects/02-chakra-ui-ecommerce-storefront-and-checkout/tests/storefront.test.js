import test from "node:test";
import assert from "node:assert/strict";
import { products, categories, formatPrice, getProduct } from "../src/data/products.js";
import { filterProducts } from "../src/domain/catalog.js";
import { calculateCartTotals } from "../src/domain/pricing.js";

test("catalog slugs are unique and all filter categories have products", () => {
    assert.equal(new Set(products.map((product) => product.slug)).size, products.length);
    for (const category of categories.filter((item) => item.id !== "all")) {
        assert.ok(products.some((product) => product.category === category.id), `${category.label} should have products`);
    }
    assert.equal(products.length, 12);
});

test("product lookup and currency formatting use the catalog values", () => {
    assert.equal(getProduct("everyday-canvas-tote")?.id, "p-101");
    assert.equal(getProduct("missing-item"), undefined);
    assert.equal(formatPrice(32), "$32.00");
});

test("catalog filters combine category, query, price and rating", () => {
    const result = filterProducts(products, { category: "home", query: "mug", priceCap: "40", topRated: true });
    assert.deepEqual(result.map((product) => product.slug), ["quiet-morning-mug"]);
    assert.equal(filterProducts(products, { query: "not in catalog" }).length, 0);
});

test("catalog sorting keeps the requested price and popularity order", () => {
    const lowToHigh = filterProducts(products, { sort: "price-low" });
    assert.ok(lowToHigh[0].price <= lowToHigh.at(-1).price);
    const popular = filterProducts(products, { sort: "popular" });
    assert.ok(popular[0].rating >= popular.at(-1).rating);
});

test("cart totals apply the demo promotion and shipping threshold", () => {
    const lines = [{ product: products[0], quantity: 2 }];
    assert.deepEqual(calculateCartTotals(lines, { promoPercent: 10 }), { subtotal: 64, discount: 6.4, shipping: 7, total: 64.6 });
    assert.deepEqual(calculateCartTotals([{ product: products[5], quantity: 3 }]), { subtotal: 84, discount: 0, shipping: 0, total: 84 });
    assert.deepEqual(calculateCartTotals([]), { subtotal: 0, discount: 0, shipping: 0, total: 0 });
});
