import assert from "node:assert";
import { describe, it } from "node:test";
import { compositeTuiLine, SEGMENT_RESET } from "../src/tui.ts";

describe("overlay across the whole row", () => {
	const base = "\x1b[42mbase 日本 line\x1b[49m";

	it("replaces the base line and pads to the full width", () => {
		for (const [overlay, padding] of [
			["0123456789", 0],
			["\x1b[31m日本語\x1b[39m", 4],
			["", 10],
		] as const) {
			const out = compositeTuiLine(base, overlay, 0, 10, 10);
			assert.strictEqual(out, `${SEGMENT_RESET}${overlay}${" ".repeat(padding)}${SEGMENT_RESET}`);
		}
	});

	it("still cuts an overlay line that is too long", () => {
		const out = compositeTuiLine(base, "012345678日", 0, 10, 10);
		assert.strictEqual(out, `${SEGMENT_RESET}012345678 ${SEGMENT_RESET}`);
	});

	it("keeps the base line beside an overlay that starts at the first column but is narrower", () => {
		const out = compositeTuiLine("0123456789", "ab", 0, 4, 10);
		assert.strictEqual(out, `${SEGMENT_RESET}ab  ${SEGMENT_RESET}456789`);
	});
});
