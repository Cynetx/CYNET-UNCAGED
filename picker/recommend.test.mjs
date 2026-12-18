import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { parseCapacity, recommend } from "./recommend.mjs";

const { models } = JSON.parse(readFileSync(new URL("../catalog.json", import.meta.url)));
const base = { ram: 16, vram: 0, accelerator: "cpu", context: 4096, disk: null, cores: null, priority: "balanced" };
const select = overrides => recommend(models, { ...base, ...overrides });
const modelPlan = (results, name) => results.find(item => item.model.name === name)?.settings;

test("accepts Persian and Arabic numerals and rejects malformed capacities", () => {
  assert.equal(parseCapacity(" ۱۶٫۵ "), 16.5);
  assert.equal(parseCapacity("٨"), 8);
  for (const value of ["", "8 GB", "1e2", "-2", "۴..۲"]) assert.ok(Number.isNaN(parseCapacity(value)));
});

test("limits 4 GiB CPU systems to the smallest models and falls back on context", () => {
  const { results } = select({ ram: 4, context: 32768 });
  assert.ok(results.length > 0);
  assert.ok(results.every(result => result.model.bytes < 2e9));
  assert.ok(results.some(result => result.settings.context < 32768));
  assert.ok(results.every(result => result.settings.mode === "cpu" && result.settings.layers === 0));
});

test("distinguishes full and partial offload with the same 8 GiB card", () => {
  const { results } = select({ accelerator: "amd", vram: 8, context: 8192 });
  assert.equal(modelPlan(results, "Qwen3.5 9B").mode, "gpu");
  const hybrid = modelPlan(results, "Gemma 4 12B");
  assert.equal(hybrid.mode, "hybrid");
  assert.ok(hybrid.layers > 0 && hybrid.layers < 48);
  assert.equal(hybrid.backend, "Vulkan");
  assert.equal(hybrid.cache, false);
  assert.equal(hybrid.sampling.temperature, 0.6);
});

test("does not count shared VRAM as additional memory", () => {
  for (const accelerator of ["apple", "shared", "cpu"]) {
    const small = select({ ram: 8, accelerator, vram: 128 });
    assert.ok(!modelPlan(small.results, "Qwen3.8 27B"));
  }
  const mac = select({ ram: 96, accelerator: "apple" });
  assert.equal(modelPlan(mac.results, "Qwen3.5 122B-A10B").backend, "Metal");
});

test("applies disk filtering after finding memory-compatible models", () => {
  const { results, diskExcluded } = select({ disk: 1 });
  assert.equal(results.length, 1);
  assert.equal(results[0].model.name, "Qwen3.5 0.8B");
  assert.ok(diskExcluded > 0);
  assert.equal(select({ disk: 0 }).results.length, 0);
});

test("all published models have a usable sampling profile and unique catalog entries", () => {
  const { results } = select({ ram: 128, cores: 10 });
  assert.equal(new Set(models.map(model => model.repo)).size, models.length);
  assert.equal(results.length, models.length);
  assert.ok(results.every(result => result.settings.sampling.temperature > 0 && result.settings.threads === 10));
  assert.equal(modelPlan(results, "Gemma 4 E4B").sampling.topK, 64);
  assert.equal(modelPlan(results, "Mistral Small 3.2 24B").sampling.temperature, 0.15);
});

test("speed and capacity priorities order models in opposite directions within CPU mode", () => {
  const speed = select({ priority: "speed" }).results;
  const capacity = select({ priority: "capacity" }).results;
  assert.equal(speed[0].model.repo, capacity.at(-1).model.repo);
  assert.equal(capacity[0].model.repo, speed.at(-1).model.repo);
});
