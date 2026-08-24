import {expect} from "vitest";
import {getMessageLimit} from "../../../../client/js/helpers/messageLimit";

describe("getMessageLimit helper", function () {
	it("keeps 100 messages in a non active channel", function () {
		expect(getMessageLimit(false, false)).to.equal(100);
		expect(getMessageLimit(false, true)).to.equal(100);
	});

	it("keeps 1500 messages in the active channel when scrolled to the bottom", function () {
		expect(getMessageLimit(true, true)).to.equal(1500);
	});

	it("caps the active channel even when scrolled up", function () {
		expect(getMessageLimit(true, false)).to.equal(10000);
	});
});
