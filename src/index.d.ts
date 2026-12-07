export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestBuildingRegisterInput {
	/** 시도·시군구를 뺀 도로명과 본번 */
	address: string;
	/** 일반 또는 집합 */
	ledgerSe: string;
	/** 일반일 때: 총괄, 일반, 다가구 */
	kind?: string;
	/** 집합일 때: 총괄, 표제부, 전유부, 임대형기숙사 */
	part?: string;
	/** 01 도로명, 02 지번 */
	addrSe?: string;
	/** 지상 0, 지하 1, 공중 2 */
	ground?: string;
	/** 부번 */
	bubun?: string;
	/** 동 이름 */
	dngNm?: string;
	/** 호 이름 */
	hoNm?: string;
}
/** 건축물대장 조회 요청 */
export function requestBuildingRegister(input: RequestBuildingRegisterInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetBuildingRegisterInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 건축물대장 결과 조회 */
export function getBuildingRegister(input: GetBuildingRegisterInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface SearchBuildingRegisterInput {
	/** 필지고유번호 19자리입니다(시군구 5 + 법정동 5 + 대지·산 1 + 본번 4 + 부번 4). 보내면 `sigunguCd`·`bjdongCd`·`platGbCd`·`bun`·`ji`는 무시합니다. 하이픈·공백 없이 숫자 19자리 문자열로 보냅니다. 11번째 자리는 `1`(대지) 또는 `2`(산)여야 하며, 형식이 다르면 실패합니다. JSON 본문으로 보낼 때도 숫자가 아니라 문자열로 보내야 앞자리 0과 자릿수가 보존됩니다. 예: `1168010100100120000` */
	pnu?: string;
	/** 시군구코드 5자리입니다. `pnu`가 없을 때 필요합니다. 법정동코드 10자리의 앞 5자리입니다. 예: `11680` */
	sigunguCd?: string;
	/** 법정동코드 5자리입니다. `pnu`가 없을 때 필요합니다. 법정동코드 10자리의 뒤 5자리입니다. 예: `10100` */
	bjdongCd?: string;
	/** 대지·산 구분입니다. `0` 대지(기본), `1` 산. `대지`·`대`·`산`·`임야` 표기도 받으며 그 밖의 값은 실패합니다. PNU의 11번째 자리(`1` 대지·`2` 산)와 값이 다르니 주의하세요. */
	platGbCd?: string;
	/** 본번입니다. 1~4자리 숫자를 받아 앞을 0으로 채워 4자리로 맞춥니다(`12` → `0012`). 생략하면 `0000`입니다. 숫자가 아닌 글자가 섞이거나 5자리 이상이면 실패합니다. */
	bun?: string;
	/** 부번입니다. 본번과 같은 규칙으로 4자리로 맞추며 생략하면 `0000`입니다. */
	ji?: string;
	/** 조회할 대장 종류입니다. 기본 `title`입니다. 아래 type 허용값 표의 영문 값이나 한글 이름(예: `전유부`)을 씁니다. */
	type?: string;
	/** 대장 생성일 범위의 시작입니다. `title`·`recap`에서만 씁니다. `2024`·`2024-06`·`202406`·`20240101`·`2024-01-01` 형식을 받으며, 연·월만 보내면 그 기간의 첫날로 맞춥니다. */
	startDate?: string;
	/** 대장 생성일 범위의 끝입니다. `title`·`recap`에서만 씁니다. 연·월만 보내면 그 기간의 마지막 날로 맞춥니다(`2024` → `20241231`). */
	endDate?: string;
	/** 동 이름입니다. `floor`·`expos`·`area`·`price`에서 씁니다. 대장 표기와 같게 보냅니다(예: `101동`). 40자까지 읽습니다. */
	dongNm?: string;
	/** 호 이름입니다. `floor`·`expos`·`area`·`price`에서 씁니다. 예: `1203호`. 40자까지 읽습니다. */
	hoNm?: string;
	/** 층 번호입니다. `area`에서만 씁니다. -99~999 사이 정수이며 지하는 음수로 보냅니다(지하 1층 → `-1`). */
	flrNo?: number;
	/** 쪽 번호입니다. 1부터 시작하며 기본 1입니다. 0 이하이거나 숫자가 아니면 1로 봅니다. */
	pageNo?: number;
	/** 한 쪽에 받을 건수입니다. 기본 20, 최대 100입니다. 100보다 크게 보내면 100으로 맞춥니다. */
	numOfRows?: number;
}
/** 건축물대장 즉시 조회 */
export function searchBuildingRegister(input: SearchBuildingRegisterInput, options?: ApickOptions): Promise<ApickResponse>;

export function waitForBuildingRegister(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestBuildingRegister(input: RequestBuildingRegisterInput, options?: ApickOptions): Promise<ApickResponse>;
	getBuildingRegister(input: GetBuildingRegisterInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	searchBuildingRegister(input: SearchBuildingRegisterInput, options?: ApickOptions): Promise<ApickResponse>;
	waitForBuildingRegister(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestBuildingRegister;
export default main;
