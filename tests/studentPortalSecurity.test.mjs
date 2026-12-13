import assert from "node:assert/strict";
import { createHash, createHmac } from "node:crypto";
import { describe, it } from "node:test";
import {
  extractClientIpFromHeaders,
  isSameOriginHeaders,
  isValidAttendanceMonth,
  isValidOpaqueStudentToken,
  normalizeAllowedStudentPhotoMime,
  signErpRequest,
  validateMediaRequestPath,
} from "../src/lib/server/websiteSecurity.ts";

describe("Phase 2A-2 Student Portal BFF Security & Contract Verification", () => {
  it("signErpRequest signs POST JSON bodies canonically matching Laravel AuthenticateWebsiteApi", () => {
    const token = "a".repeat(64);
    const hmacSecret = "b".repeat(64);
    const ts = 1765600000;
    const nonce = "6ba7b810-9dad-11d1-80b4-00c04fd430c8";
    const rawBody = JSON.stringify({
      studentId: "24120P00057",
      password: "01706344362",
    });

    const headers = signErpRequest(
      "POST",
      "/api/v1/website/student/auth/login",
      rawBody,
      {
        token,
        hmacSecret,
        timestamp: ts,
        nonce,
      },
    );

    const expectedBodyHash = createHash("sha256")
      .update(rawBody, "utf8")
      .digest("hex");
    const expectedCanonical = [
      "POST",
      "/api/v1/website/student/auth/login",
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

    // Tampering body produces a different signature
    const mutatedHeaders = signErpRequest(
      "POST",
      "/api/v1/website/student/auth/login",
      rawBody + " ",
      {
        token,
        hmacSecret,
        timestamp: ts,
        nonce,
      },
    );
    assert.notEqual(
      mutatedHeaders["X-MACS-Signature"],
      headers["X-MACS-Signature"],
    );

    // Query params stripped on authenticated student GET
    const meWithQuery = signErpRequest(
      "GET",
      "/api/v1/website/student/me?ignore=1",
      "",
      { token, hmacSecret, timestamp: ts, nonce },
    );
    const meClean = signErpRequest("GET", "/api/v1/website/student/me", "", {
      token,
      hmacSecret,
      timestamp: ts,
      nonce,
    });
    assert.equal(
      meWithQuery["X-MACS-Signature"],
      meClean["X-MACS-Signature"],
    );
  });

  it("isValidOpaqueStudentToken accepts exact 64-char lowercase hex and rejects invalid values", () => {
    assert.equal(isValidOpaqueStudentToken("0123456789abcdef".repeat(4)), true);
    assert.equal(isValidOpaqueStudentToken("0123456789ABCDEF".repeat(4)), false);
    assert.equal(isValidOpaqueStudentToken("a".repeat(63)), false);
    assert.equal(isValidOpaqueStudentToken("a".repeat(65)), false);
    assert.equal(isValidOpaqueStudentToken("g".repeat(64)), false);
    assert.equal(isValidOpaqueStudentToken(""), false);
    assert.equal(isValidOpaqueStudentToken(null), false);
    assert.equal(isValidOpaqueStudentToken(undefined), false);
    assert.equal(isValidOpaqueStudentToken(12345), false);
  });

  it("normalizeAllowedStudentPhotoMime strictly allows JPEG/PNG/WebP and blocks SVG and HTML", () => {
    assert.equal(
      normalizeAllowedStudentPhotoMime("image/jpeg"),
      "image/jpeg",
    );
    assert.equal(
      normalizeAllowedStudentPhotoMime("image/png; charset=binary"),
      "image/png",
    );
    assert.equal(
      normalizeAllowedStudentPhotoMime("IMAGE/WEBP"),
      "image/webp",
    );

    assert.equal(normalizeAllowedStudentPhotoMime("image/svg+xml"), null);
    assert.equal(normalizeAllowedStudentPhotoMime("image/svg+xml; charset=utf-8"), null);
    assert.equal(normalizeAllowedStudentPhotoMime("application/pdf"), null);
    assert.equal(normalizeAllowedStudentPhotoMime("text/html"), null);
    assert.equal(normalizeAllowedStudentPhotoMime(""), null);
    assert.equal(normalizeAllowedStudentPhotoMime(null), null);
  });

  it("extractClientIpFromHeaders validates IPv4/IPv6 and ignores malformed values", () => {
    assert.equal(
      extractClientIpFromHeaders(
        new Headers({
          "cf-connecting-ip": "198.51.100.77",
          "x-forwarded-for": "203.0.113.42, 10.0.0.1",
        }),
      ),
      "198.51.100.77",
    );
    assert.equal(
      extractClientIpFromHeaders(
        new Headers({ "x-forwarded-for": "203.0.113.42, 10.0.0.1" }),
      ),
      "203.0.113.42",
    );
    assert.equal(
      extractClientIpFromHeaders(new Headers({ "x-real-ip": "2001:db8::1" })),
      "2001:db8::1",
    );
    assert.equal(
      extractClientIpFromHeaders(
        new Headers({ "x-forwarded-for": "not-an-ip, 10.0.0.1" }),
      ),
      undefined,
    );
    assert.equal(
      extractClientIpFromHeaders({
        get: (name) =>
          name.toLowerCase() === "x-real-ip" ? "127.0.0.1\r\nX-Evil: 1" : null,
      }),
      undefined,
    );
  });

  it("isSameOriginHeaders enforces strict same-origin CSRF protection", () => {
    // Valid local dev POST
    assert.equal(
      isSameOriginHeaders(
        new Headers({
          host: "localhost:3000",
          origin: "http://localhost:3000",
          "sec-fetch-site": "same-origin",
        }),
        "http://localhost:3000/api/student/auth/login",
      ),
      true,
    );

    // Valid production HTTPS behind reverse proxy
    assert.equal(
      isSameOriginHeaders(
        new Headers({
          "x-forwarded-host": "macsschool.edu.bd",
          "x-forwarded-proto": "https",
          origin: "https://macsschool.edu.bd",
        }),
        "http://127.0.0.1:3000/api/student/auth/login",
      ),
      true,
    );

    // Valid Referer fallback when Origin absent
    assert.equal(
      isSameOriginHeaders(
        new Headers({
          host: "localhost:3000",
          referer: "http://localhost:3000/login",
        }),
        "http://localhost:3000/api/student/auth/login",
      ),
      true,
    );

    // Cross-origin attacker rejected
    assert.equal(
      isSameOriginHeaders(
        new Headers({
          host: "macsschool.edu.bd",
          origin: "https://evil.example",
        }),
        "https://macsschool.edu.bd/api/student/auth/login",
      ),
      false,
    );

    // Subdomain suffix spoof rejected
    assert.equal(
      isSameOriginHeaders(
        new Headers({
          "x-forwarded-host": "macsschool.edu.bd",
          "x-forwarded-proto": "https",
          origin: "https://macsschool.edu.bd.evil.example",
        }),
        "https://macsschool.edu.bd/api/student/auth/login",
      ),
      false,
    );

    // Protocol mismatch rejected
    assert.equal(
      isSameOriginHeaders(
        new Headers({
          "x-forwarded-host": "macsschool.edu.bd",
          "x-forwarded-proto": "https",
          origin: "http://macsschool.edu.bd",
        }),
        "http://127.0.0.1:3000/api/student/auth/login",
      ),
      false,
    );

    // Origin: null rejected
    assert.equal(
      isSameOriginHeaders(
        new Headers({
          host: "localhost:3000",
          origin: "null",
        }),
        "http://localhost:3000/api/student/auth/login",
      ),
      false,
    );

    // Sec-Fetch-Site: cross-site rejected even if Referer present
    assert.equal(
      isSameOriginHeaders(
        new Headers({
          host: "localhost:3000",
          referer: "http://localhost:3000/login",
          "sec-fetch-site": "cross-site",
        }),
        "http://localhost:3000/api/student/auth/login",
      ),
      false,
    );

    // Valid production HTTPS behind aaPanel Nginx reverse proxy WITHOUT X-Forwarded-Proto
    assert.equal(
      isSameOriginHeaders(
        new Headers({
          host: "macsschoolandcollege.edu.bd",
          origin: "https://macsschoolandcollege.edu.bd",
          "sec-fetch-site": "same-origin",
        }),
        "http://macsschoolandcollege.edu.bd/api/student/auth/login",
      ),
      true,
    );

    // Valid production HTTPS behind Cloudflare Flexible SSL (cf-visitor=https, x-forwarded-proto=http)
    assert.equal(
      isSameOriginHeaders(
        new Headers({
          host: "macsschoolandcollege.edu.bd:443",
          "cf-visitor": '{"scheme":"https"}',
          "x-forwarded-proto": "http",
          origin: "https://macsschoolandcollege.edu.bd",
        }),
        "http://127.0.0.1:3000/api/student/auth/login",
      ),
      true,
    );

    // Protocol downgrade rejected when Cloudflare cf-visitor reports https
    assert.equal(
      isSameOriginHeaders(
        new Headers({
          host: "macsschoolandcollege.edu.bd",
          "cf-visitor": '{"scheme":"https"}',
          origin: "http://macsschoolandcollege.edu.bd",
        }),
        "http://127.0.0.1:3000/api/student/auth/login",
      ),
      false,
    );

    // Valid production HTTPS when proxy sends loopback Host but MACS_PUBLIC_ORIGIN is configured
    assert.equal(
      isSameOriginHeaders(
        new Headers({
          host: "127.0.0.1:3000",
          origin: "https://macsschoolandcollege.edu.bd",
          "sec-fetch-site": "same-origin",
        }),
        "http://127.0.0.1:3000/api/student/auth/login",
        ["https://macsschoolandcollege.edu.bd"],
      ),
      true,
    );

    // Cross-origin attacker STILL rejected even when MACS_PUBLIC_ORIGIN is configured
    assert.equal(
      isSameOriginHeaders(
        new Headers({
          host: "127.0.0.1:3000",
          origin: "https://evil.example",
        }),
        "http://127.0.0.1:3000/api/student/auth/login",
        ["https://macsschoolandcollege.edu.bd"],
      ),
      false,
    );

    // Missing both Origin and Referer rejected
    assert.equal(
      isSameOriginHeaders(
        new Headers({ host: "localhost:3000" }),
        "http://localhost:3000/api/student/auth/login",
      ),
      false,
    );
  });

  it("isValidAttendanceMonth strictly accepts YYYY-MM (01..12) and rejects malformed values", () => {
    assert.equal(isValidAttendanceMonth("2026-12"), true);
    assert.equal(isValidAttendanceMonth("2025-01"), true);
    assert.equal(isValidAttendanceMonth("2026-06"), true);

    assert.equal(isValidAttendanceMonth("2026-13"), false);
    assert.equal(isValidAttendanceMonth("2026-00"), false);
    assert.equal(isValidAttendanceMonth("2026-1"), false);
    assert.equal(isValidAttendanceMonth("26-12"), false);
    assert.equal(isValidAttendanceMonth("../etc"), false);
    assert.equal(isValidAttendanceMonth("2026-12-01"), false);
    assert.equal(isValidAttendanceMonth(""), false);
    assert.equal(isValidAttendanceMonth(null), false);
    assert.equal(isValidAttendanceMonth(undefined), false);
  });

  it("public /api/media bucket allowlist remains strictly restricted away from student photos", () => {
    assert.equal(
      validateMediaRequestPath(["student_photos", "avatar.jpg"]),
      null,
    );
    assert.equal(validateMediaRequestPath(["student", "photo.jpg"]), null);
    assert.ok(
      validateMediaRequestPath(["notices", "2026-12", "doc.pdf"]),
    );
    assert.ok(
      validateMediaRequestPath(["events", "2026-12", "banner.webp"]),
    );
  });
});
