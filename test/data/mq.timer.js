describe("The MQ.Timer", function () {
	"use strict";

	it("If a timeout is not set, the default value 30 ms will be used", function () {
		var timer = new MQ.Timer();

		expect(timer.timeout).toBe(30);
	});

	it("The timer invokes a callback function after the specified time", function () {
		// setTimeout runs on a monotonic clock and Date does not, so the measured delta can come out a
		// millisecond or two short of the timeout. The tolerance keeps the test from flaking on that.
		var timeout = 500,
			tolerance = 5,
			start = new Date();

		return new Promise(function (resolve) {
			var timer = new MQ.Timer(timeout, function () {
				var delta = new Date() - start;

				expect(delta).toBeGreaterThanOrEqual(timeout - tolerance);
				resolve();
			});

			timer.run();
		});
	});

	it("The method cancel stops the timer", function () {
		var timeout = 50,
			defused = true;

		return new Promise(function (resolve) {
			var timer = new MQ.Timer(timeout, function () {
				defused = false;
			});

			timer.run();
			timer.cancel();

			setTimeout(function () {
				expect(defused).toBeTruthy();
				resolve();
			}, timeout);
		});
	});

	it("When a timer is not running, the cancel method has no effect", function () {
		var timer,
			timeout = 50,
			callback = function () {};

		timer = new MQ.Timer(timeout, callback);

		expect(function () {
			timer.cancel();
		}).not.toThrowError();
		expect(timer.timeout).toBe(timeout);
		expect(timer.callback).toEqual(callback);
	});

	it("A timer provides version", function () {
		var timer = new MQ.Timer();

		expect(timer.version).toBeDefined();
	});
});
