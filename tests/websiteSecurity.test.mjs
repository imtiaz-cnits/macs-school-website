import assert from "node:assert/strict";
import { createHash, createHmac } from "node:crypto";
import { describe, it } from "node:test";
import {
  buildSafeMediaProxyUrl,
  filterRevalidatePayload,
  normalizeAllowedMediaMime,
  normalizeResultIdentifier,
  sanitizePdfFilename,
  signErpRequest,
  validateMediaRequestPath,
  verifyRevalidateWebhook,
} from "../src/lib/server/websiteSecurity.ts";

describe("Phase 1B Server-to-Server Security & Contract Verification", () => {
  it("signErpRequest matches Laravel AuthenticateWebsiteApi canonical string and strips query params", () => {
    const token = "test-bearer-token-64";
    const hmacSecret = "test-hmac-secret-64";
    const ts = 1765300000;
    const nonce = "550e8400-e29b-41d4-a716-446655440000";

    const headers = signErpRequest(
      "get",
      "/api/v1/website/notices?category=important&limit=20",
      "",
      {
        token,
        hmacSecret,
        timestamp: ts,
        nonce,
      },
    );

    const expectedBodyHash = createHash("sha256").update("", "utf8").digest("hex");
    const expectedCanonical = [
      "GET",
      "/api/v1/website/notices",
      String(ts),
      nonce,
      expectedBodyHash,
    ].join("\n");
    const expectedSig = createHmac("sha256", hmacSecret)
      .update(expectedCanonical, "utf8")
      .digest("hex");

    assert.equal(headers.Authorization, `Bearer ${token}`);
    assert.equal(headers["X-MACS-Timestamp"], String(ts));
    assert.equal(headers["X-MACS-Nonce"], nonce);
    assert.equal(headers["X-MACS-Signature"], expectedSig);
  });

  it("validateMediaRequestPath & normalizeAllowedMediaMime allow safe files and reject traversal, ERP buckets, and SVG", () => {
    const validPdf = validateMediaRequestPath([
      "notices",
      "2026-12",
      "abcdef0123456789abcdef0123456789.pdf",
    ]);
    assert.ok(validPdf);
    assert.equal(validPdf.bucket, "notices");
    assert.equal(
      validPdf.relativePath,
      "2026-12/abcdef0123456789abcdef0123456789.pdf",
    );
    assert.equal(
      normalizeAllowedMediaMime("notices", "application/pdf"),
      "application/pdf",
    );
    assert.equal(normalizeAllowedMediaMime("notices", "image/png"), null);

    const validImg = validateMediaRequestPath([
      "events",
      "2026-12",
      "0123456789abcdef0123456789abcdef.webp",
    ]);
    assert.ok(validImg);
    assert.equal(
      normalizeAllowedMediaMime("events", "image/webp"),
      "image/webp",
    );
    assert.equal(
      normalizeAllowedMediaMime("events", "image/jpeg; charset=binary"),
      "image/jpeg",
    );

    // SVG strictly rejected
    assert.equal(normalizeAllowedMediaMime("events", "image/svg+xml"), null);
    assert.equal(normalizeAllowedMediaMime("notices", "image/svg+xml"), null);

    // Path traversal & backslashes strictly rejected
    assert.equal(
      validateMediaRequestPath(["notices", "..", "..", ".env"]),
      null,
    );
    assert.equal(
      validateMediaRequestPath(["notices", "%2e%2e", "secret.pdf"]),
      null,
    );
    assert.equal(
      validateMediaRequestPath(["notices", "2026-12\\file.pdf"]),
      null,
    );
    assert.equal(validateMediaRequestPath(["notices"]), null);

    // Unwhitelisted ERP buckets strictly rejected
    assert.equal(
      validateMediaRequestPath(["student_photos", "private.jpg"]),
      null,
    );
    assert.equal(
      validateMediaRequestPath(["teacher_photos", "staff.jpg"]),
      null,
    );

    // Safe proxy URL mapping rejects raw ERP URLs
    assert.equal(
      buildSafeMediaProxyUrl("notices/2026-12/abc123.pdf"),
      "/api/media/notices/2026-12/abc123.pdf",
    );
    assert.equal(
      buildSafeMediaProxyUrl("http://127.0.0.1:8000/storage/website/a.pdf"),
      undefined,
    );
    assert.equal(
      buildSafeMediaProxyUrl("student_photos/private.jpg"),
      undefined,
    );
  });

  it("verifyRevalidateWebhook & filterRevalidatePayload enforce HMAC, 120s window, and strict allowlists", () => {
    const secret = "revalidate-webhook-secret-64";
    const now = 1765300500;
    const rawBody = JSON.stringify({
      tags: ["notices", "ticker", "unauthorized-tag"],
      mode: "expire",
      paths: ["/", "/notices", "/admin/users"],
    });

    const validSig = createHmac("sha256", secret)
      .update(`${now}.${rawBody}`, "utf8")
      .digest("hex");

    const ok = verifyRevalidateWebhook({
      timestampHeader: String(now - 30),
      signatureHeader: createHmac("sha256", secret)
        .update(`${now - 30}.${rawBody}`, "utf8")
        .digest("hex"),
      rawBody,
      secret,
      nowSeconds: now,
    });
    assert.equal(ok.valid, true);

    const tampered = verifyRevalidateWebhook({
      timestampHeader: String(now),
      signatureHeader: validSig,
      rawBody: rawBody + " ",
      secret,
      nowSeconds: now,
    });
    assert.equal(tampered.valid, false);
    assert.equal(tampered.code, "INVALID_SIGNATURE");

    const wrongSecret = verifyRevalidateWebhook({
      timestampHeader: String(now),
      signatureHeader: validSig,
      rawBody,
      secret: "different-secret",
      nowSeconds: now,
    });
    assert.equal(wrongSecret.valid, false);
    assert.equal(wrongSecret.code, "INVALID_SIGNATURE");

    const expired = verifyRevalidateWebhook({
      timestampHeader: String(now - 121),
      signatureHeader: createHmac("sha256", secret)
        .update(`${now - 121}.${rawBody}`, "utf8")
        .digest("hex"),
      rawBody,
      secret,
      nowSeconds: now,
    });
    assert.equal(expired.valid, false);
    assert.equal(expired.code, "EXPIRED_TIMESTAMP");

    const filtered = filterRevalidatePayload(JSON.parse(rawBody));
    assert.ok(filtered);
    assert.equal(filtered.mode, "expire");
    assert.deepEqual(filtered.tags, ["notices", "ticker"]);
    assert.deepEqual(filtered.paths, ["/", "/notices"]);

    // Verify `results-filters` tag is whitelisted for on-demand public result filter revalidation
    const resultsFiltered = filterRevalidatePayload({
      tags: ["results-filters", "invalid-tag"],
      mode: "expire",
      paths: ["/", "/portal"],
    });
    assert.ok(resultsFiltered);
    assert.equal(resultsFiltered.mode, "expire");
    assert.deepEqual(resultsFiltered.tags, ["results-filters"]);
    assert.deepEqual(resultsFiltered.paths, ["/"]);
  });

  it("normalizeResultIdentifier converts Bangla digits cleanly and rejects unsafe/invalid strings", () => {
    assert.equal(normalizeResultIdentifier("১"), "1");
    assert.equal(normalizeResultIdentifier("  ০১২৩৪৫৬৭৮৯  "), "0123456789");
    assert.equal(normalizeResultIdentifier(" 24120p00057 "), "24120P00057");
    assert.equal(normalizeResultIdentifier("MACS-2026-01"), "MACS-2026-01");

    // Invalid inputs rejected
    assert.equal(normalizeResultIdentifier(""), "");
    assert.equal(normalizeResultIdentifier("   "), "");
    assert.equal(normalizeResultIdentifier(null), "");
    assert.equal(normalizeResultIdentifier("1; DROP TABLE"), "");
    assert.equal(normalizeResultIdentifier("../secret"), "");
    assert.equal(normalizeResultIdentifier("A".repeat(33)), "");
  });

  it("sanitizePdfFilename allows clean PDF filenames and blocks path traversal and header injection", () => {
    assert.equal(
      sanitizePdfFilename(
        'inline; filename="MACS_Progress_Report_24120P00057_1st_Term_Exam_2026.pdf"',
      ),
      "MACS_Progress_Report_24120P00057_1st_Term_Exam_2026.pdf",
    );
    assert.equal(
      sanitizePdfFilename("attachment; filename=report_01.pdf"),
      "report_01.pdf",
    );

    const fallback = "MACS_Academic_Progress_Report.pdf";
    assert.equal(sanitizePdfFilename(null), fallback);
    assert.equal(
      sanitizePdfFilename('inline; filename="../../etc/passwd.pdf"'),
      fallback,
    );
    assert.equal(
      sanitizePdfFilename('inline; filename="foo\\bar.pdf"'),
      fallback,
    );
    assert.equal(
      sanitizePdfFilename(
        'inline; filename="ok.pdf"\r\nX-Injected: evil',
      ),
      fallback,
    );
    assert.equal(
      sanitizePdfFilename('inline; filename="evil\0.pdf"'),
      fallback,
    );
  });
});
