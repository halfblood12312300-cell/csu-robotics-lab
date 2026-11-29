import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { TestDatabase } from "./helpers.ts";
import { defaultSettings, normalizeSettings } from "../../app/site-config.ts";
import { settingsSchema } from "../../app/settings-schema.ts";
import { createPublicSnapshot } from "../../app/public-snapshot.ts";
import { getArticles, getSettings } from "../api.ts";

const m0004 = readFileSync(new URL("../migrations/0004_wjx_and_performance.sql", import.meta.url), "utf8");
const m0005 = readFileSync(new URL("../migrations/0005_robotics_development_article.sql", import.meta.url), "utf8");
const m0006 = readFileSync(new URL("../migrations/0006_content_upgrade.sql", import.meta.url), "utf8");
const m0007 = readFileSync(new URL("../migrations/0007_tone_and_gallery_cleanup.sql", import.meta.url), "utf8");

test("0006 content upgrade migration preserves owner article, welcome, and live registration config while removing only task-loop and platforms", async () => {
  const database = new TestDatabase();
  try {
    database.sqlite.exec(m0004);
    database.sqlite.exec(m0005);

    // Simulate production state: revision 8, registrationOpen true, trailing space in externalUrl,
    // owner article already published, legacy Codex articles present in D1.
    const prod = structuredClone(defaultSettings);
    prod.revision = 8;
    prod.registrationOpen = true;
    prod.deadline = "2026-12-31";
    prod.contact = "224127@csu.edu.cn";
    prod.location = "中南大学数学与统计学院数理楼236";
    prod.registration.mode = "external";
    prod.registration.externalUrl = "https://www.wjx.top/vm/rbkF28c.aspx# ";
    database.sqlite.prepare("UPDATE settings SET value=? WHERE id='site'").run(JSON.stringify(prod));

    database.sqlite.prepare("UPDATE articles SET status='published', body='原文保留校验' WHERE id='what-we-mean-by-robotics-development'").run();
    for (const [id, title, category] of [
      ["welcome", "从一个想法，到一次真实的机器人实验", "招新通知"],
      ["task-loop", "机器人怎样把一句指令变成行动", "研究导读"],
      ["platforms", "两种机器人平台，连接算法与现实", "平台介绍"],
    ]) {
      database.sqlite.prepare(
        "INSERT OR REPLACE INTO articles (id,title,category,summary,body,cover,media,status,date,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?)",
      ).run(id, title, category, "旧摘要", "旧正文", "", "[]", "published", "", "2026-11-26T00:00:00.000Z");
    }

    database.sqlite.exec(m0006);

    const env = { DB: database } as any;
    const settings = await getSettings(env);
    assert.ok(settingsSchema.safeParse(settings).success);
    assert.equal(settings.revision, 9);
    assert.equal(settings.registrationOpen, true);
    assert.equal(settings.deadline, "2026-12-31");
    assert.equal(settings.contact, "224127@csu.edu.cn");
    assert.equal(settings.registration.mode, "external");
    assert.equal(settings.registration.externalUrl, "https://www.wjx.top/vm/rbkF28c.aspx#");
    assert.match(settings.location, /238/);
    assert.match(settings.location, /236/);
    assert.equal(settings.home.stories.limit, 6);
    assert.equal(settings.home.stories.featuredIds[0], "what-we-mean-by-robotics-development");
    assert.equal(settings.home.projects.items.length, 3);
    assert.ok(settings.home.projects.items.every((item) => item.link.enabled && item.link.href === "/articles/three-planned-projects-explained"));

    const articles = await getArticles(env, true);
    const ids = new Set(articles.map((a: any) => a.id));
    assert.equal(ids.has("task-loop"), false);
    assert.equal(ids.has("platforms"), false);
    assert.equal(ids.has("what-we-mean-by-robotics-development"), true);
    assert.equal(ids.has("welcome"), true);

    const ownerArticle = articles.find((a: any) => a.id === "what-we-mean-by-robotics-development");
    assert.equal(ownerArticle.body, "原文保留校验");
    assert.equal(ownerArticle.status, "published");

    for (const newId of [
      "why-math-students-build-robots",
      "from-general-llm-to-robot-brain",
      "how-a-robot-sees-the-room",
      "three-planned-projects-explained",
      "our-six-robots-and-sim-to-real",
    ]) {
      const article = articles.find((a: any) => a.id === newId);
      assert.ok(article, "missing new article " + newId);
      assert.equal(article.status, "published");
      assert.ok(article.cover.startsWith("/media/"), newId + " cover");
      assert.ok(existsSync(resolve("public", article.cover.slice(1))), "cover file exists: " + article.cover);
      for (const m of article.media) {
        assert.ok(existsSync(resolve("public", m.url.slice(1))), "media file exists: " + m.url);
      }
      for (const match of article.body.matchAll(/!\[[^\]]*\]\((\/media\/[^)]+)\)/g)) {
        assert.ok(existsSync(resolve("public", match[1].slice(1))), "inline media exists: " + match[1]);
      }
    }

    const published = await getArticles(env, false);
    const snapshot = createPublicSnapshot({ settings, articles: published }, Date.now());
    assert.equal(snapshot.articles.length, 7);

    // Apply 0007 tone refinement & gallery removal on top of 0006
    database.sqlite.exec(m0007);
    const settingsAfter0007 = await getSettings(env);
    assert.ok(settingsSchema.safeParse(settingsAfter0007).success);
    assert.equal(settingsAfter0007.revision, 10);
    assert.equal(settingsAfter0007.registrationOpen, true);
    assert.equal(settingsAfter0007.contact, "224127@csu.edu.cn");
    assert.equal(settingsAfter0007.registration.mode, "external");
    assert.equal(settingsAfter0007.registration.externalUrl, "https://www.wjx.top/vm/rbkF28c.aspx#");
    const galleryModule = settingsAfter0007.home.modules.find((m) => m.id === "gallery");
    assert.equal(galleryModule?.enabled, false);

    const articlesAfter0007 = await getArticles(env, false);
    assert.equal(articlesAfter0007.length, 7);
    const ownerAfter0007 = articlesAfter0007.find((a: any) => a.id === "what-we-mean-by-robotics-development");
    assert.equal(ownerAfter0007.body, "原文保留校验");
    for (const newId of [
      "why-math-students-build-robots",
      "from-general-llm-to-robot-brain",
      "how-a-robot-sees-the-room",
      "three-planned-projects-explained",
      "our-six-robots-and-sim-to-real",
    ]) {
      const a = articlesAfter0007.find((item: any) => item.id === newId);
      assert.ok(a);
      assert.deepEqual(a.media, []);
      assert.equal(a.body.includes("**"), false, newId + " should not contain bold AI callouts");
      assert.equal(a.body.includes("## "), false, newId + " should not contain mechanical headings");
      for (const match of a.body.matchAll(/!\[[^\]]*\]\((\/media\/[^)]+)\)/g)) {
        assert.ok(existsSync(resolve("public", match[1].slice(1))), "inline media exists: " + match[1]);
      }
    }
    const snapshotAfter0007 = createPublicSnapshot({ settings: settingsAfter0007, articles: articlesAfter0007 }, Date.now() + 1000);
    assert.equal(snapshotAfter0007.articles.length, 7);
  } finally {
    database.close();
  }
});

test("0006 migration initializes cleanly on an empty settings table", () => {
  const database = new TestDatabase();
  try {
    database.sqlite.exec(m0006);
    const row = database.sqlite.prepare("SELECT value FROM settings WHERE id='site'").get() as { value: string };
    const result = normalizeSettings(JSON.parse(row.value));
    assert.ok(settingsSchema.safeParse(result).success);
    assert.match(result.location, /238/);
    assert.match(result.location, /236/);
  } finally {
    database.close();
  }
});
