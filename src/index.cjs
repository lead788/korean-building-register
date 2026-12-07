'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestBuildingRegister: { path: "/rest/req_building_register", method: "POST" },
	getBuildingRegister: { path: "/rest/get_building_register", method: "POST" },
	searchBuildingRegister: { path: "/rest/bldrgst", method: "POST" },
};

/** 건축물대장 조회 요청 */
function requestBuildingRegister(input, options) {
	return request(OPS.requestBuildingRegister, input, options);
}

/** 건축물대장 결과 조회 */
function getBuildingRegister(input, options) {
	return request(OPS.getBuildingRegister, input, options);
}

/** 건축물대장 즉시 조회 */
function searchBuildingRegister(input, options) {
	return request(OPS.searchBuildingRegister, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForBuildingRegister(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getBuildingRegister({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestBuildingRegister: bind(requestBuildingRegister),
		getBuildingRegister: bind(getBuildingRegister),
		searchBuildingRegister: bind(searchBuildingRegister),
		waitForBuildingRegister: function (id, options) { return waitForBuildingRegister(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestBuildingRegister;
module.exports.default = requestBuildingRegister;
Object.assign(module.exports, { requestBuildingRegister, getBuildingRegister, searchBuildingRegister, waitForBuildingRegister, createClient, ApickError });
