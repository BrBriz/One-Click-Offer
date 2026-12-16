import "./setup.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeName } from "../src/steam/trade-offer.js";

test("normalizeName: Steam and bp.tf names meet in the middle", () => {
    assert.equal(normalizeName("Non-Craftable The Festivizer"), "Non-Craftable Festivizer"); // Steam
    assert.equal(normalizeName("The Frying Pan"), "Frying Pan");                             // classic bp.tf link
    assert.equal(normalizeName("The AWPer Hand"), "AWPer Hand");
    assert.equal(normalizeName("Non-Craftable Festivizer"), "Non-Craftable Festivizer");     // next.backpack.tf link
});
