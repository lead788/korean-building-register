# korean-building-register — 건축물대장 조회 (Korean building register lookup)

[![npm](https://img.shields.io/npm/v/korean-building-register.svg)](https://www.npmjs.com/package/korean-building-register) [![license](https://img.shields.io/npm/l/korean-building-register.svg)](LICENSE)

**건축물대장을 조회하는 Node.js 라이브러리(요청→결과 방식과 즉시 조회 지원).** Look up Korean building registers with an issue-and-wait flow or direct lookup.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register) · [개발가이드](https://apick.app/dev_guide/data_building_register?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-building-register
```

```js
const { requestBuildingRegister } = require('korean-building-register');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestBuildingRegister({ address: 'sample-address', ledgerSe: 'sample-ledgerSe' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestBuildingRegister({ address: 'sample-address', ledgerSe: 'sample-ledgerSe' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**건축물대장 조회 요청** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/req_building_register/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"address":"sample-address","ledgerSe":"sample-ledgerSe"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/req_building_register \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"address":"sample-address","ledgerSe":"sample-ledgerSe"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [건축물대장 조회 요청 개발가이드](https://apick.app/dev_guide/data_building_register?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-building-register` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-building-register').requestBuildingRegister({'address':'sample-address','ledgerSe':'sample-ledgerSe'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { requestBuildingRegister } = require('korean-building-register');

const result = await requestBuildingRegister({ address: 'sample-address', ledgerSe: 'sample-ledgerSe' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestBuildingRegister()` | 건축물대장 조회 요청 | 20P |
| `getBuildingRegister()` | 건축물대장 결과 조회 | 개발가이드 참고 |
| `searchBuildingRegister()` | 건축물대장 즉시 조회 | 30P |
| `waitForBuildingRegister(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestBuildingRegister(input, options?)` — 건축물대장 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 필수 | 시도·시군구를 뺀 도로명과 본번 |
| `ledgerSe` | string | 필수 | 일반 또는 집합 |
| `kind` | string | 선택 | 일반일 때: 총괄, 일반, 다가구 |
| `part` | string | 선택 | 집합일 때: 총괄, 표제부, 전유부, 임대형기숙사 |
| `addrSe` | string | 선택 | 01 도로명, 02 지번 |
| `ground` | string | 선택 | 지상 0, 지하 1, 공중 2 |
| `bubun` | string | 선택 | 부번 |
| `dngNm` | string | 선택 | 동 이름 |
| `hoNm` | string | 선택 | 호 이름 |

### `getBuildingRegister(input, options?)` — 건축물대장 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `searchBuildingRegister(input, options?)` — 건축물대장 즉시 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pnu` | string | 조건부 | 필지고유번호 19자리입니다(시군구 5 + 법정동 5 + 대지·산 1 + 본번 4 + 부번 4). 보내면 `sigunguCd`·`bjdongCd`·`platGbCd`·`bun`·`ji`는 무시합니다. 하이픈·공백 없이 숫자 19자리 문자열로 보냅니다. 11번째 자리는 `1`(대지) 또는 `2`(산)여야 하며, 형식이 다르면 실패합니다. JSON 본문으로 보낼 때도 숫자가 아니라 문자열로 보내야 앞자리 0과 자릿수가 보존됩니다. 예: `1168010100100120000` |
| `sigunguCd` | string | 조건부 | 시군구코드 5자리입니다. `pnu`가 없을 때 필요합니다. 법정동코드 10자리의 앞 5자리입니다. 예: `11680` |
| `bjdongCd` | string | 조건부 | 법정동코드 5자리입니다. `pnu`가 없을 때 필요합니다. 법정동코드 10자리의 뒤 5자리입니다. 예: `10100` |
| `platGbCd` | string | 선택 | 대지·산 구분입니다. `0` 대지(기본), `1` 산. `대지`·`대`·`산`·`임야` 표기도 받으며 그 밖의 값은 실패합니다. PNU의 11번째 자리(`1` 대지·`2` 산)와 값이 다르니 주의하세요. |
| `bun` | string | 선택 | 본번입니다. 1~4자리 숫자를 받아 앞을 0으로 채워 4자리로 맞춥니다(`12` → `0012`). 생략하면 `0000`입니다. 숫자가 아닌 글자가 섞이거나 5자리 이상이면 실패합니다. |
| `ji` | string | 선택 | 부번입니다. 본번과 같은 규칙으로 4자리로 맞추며 생략하면 `0000`입니다. |
| `type` | string | 선택 | 조회할 대장 종류입니다. 기본 `title`입니다. 아래 type 허용값 표의 영문 값이나 한글 이름(예: `전유부`)을 씁니다. |
| `startDate` | string | 선택 | 대장 생성일 범위의 시작입니다. `title`·`recap`에서만 씁니다. `2024`·`2024-06`·`202406`·`20240101`·`2024-01-01` 형식을 받으며, 연·월만 보내면 그 기간의 첫날로 맞춥니다. |
| `endDate` | string | 선택 | 대장 생성일 범위의 끝입니다. `title`·`recap`에서만 씁니다. 연·월만 보내면 그 기간의 마지막 날로 맞춥니다(`2024` → `20241231`). |
| `dongNm` | string | 선택 | 동 이름입니다. `floor`·`expos`·`area`·`price`에서 씁니다. 대장 표기와 같게 보냅니다(예: `101동`). 40자까지 읽습니다. |
| `hoNm` | string | 선택 | 호 이름입니다. `floor`·`expos`·`area`·`price`에서 씁니다. 예: `1203호`. 40자까지 읽습니다. |
| `flrNo` | integer | 선택 | 층 번호입니다. `area`에서만 씁니다. -99~999 사이 정수이며 지하는 음수로 보냅니다(지하 1층 → `-1`). |
| `pageNo` | integer | 선택 | 쪽 번호입니다. 1부터 시작하며 기본 1입니다. 0 이하이거나 숫자가 아니면 1로 봅니다. |
| `numOfRows` | integer | 선택 | 한 쪽에 받을 건수입니다. 기본 20, 최대 100입니다. 100보다 크게 보내면 100으로 맞춥니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 승인 후 결과 받기 — `waitForBuildingRegister`

```js
const { requestBuildingRegister, waitForBuildingRegister } = require('korean-building-register');
const accepted = await requestBuildingRegister({ address: 'sample-address', ledgerSe: 'sample-ledgerSe' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForBuildingRegister(accepted.data.transactionId);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떻게 동작하나요?**

접수 함수로 인증 요청을 보내면 사용자가 휴대폰에서 승인합니다. 승인과 결과 준비가 끝날 때까지 wait 함수가 기다린 뒤 결과를 돌려줍니다. 승인 유효시간은 5분입니다.

**접수만 하면 요금이 나가나요?**

접수에는 20P 의 인증 요청 요금이 있고, 결과 단가는 결과가 처음 제공될 때 1회 차감됩니다. 같은 결과의 재조회는 무료입니다.

**실패하면 어떻게 되나요?**

건축물대장 조회는 휴대폰 승인이 필요하지 않습니다. 승인 거부·만료·실패 응답은 결과 요금이 차감되지 않습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-realestate-registry | [npm](https://www.npmjs.com/package/korean-realestate-registry) | [GitHub](https://github.com/lead788/korean-realestate-registry) |
| korean-land-register | [npm](https://www.npmjs.com/package/korean-land-register) | [GitHub](https://github.com/lead788/korean-land-register) |

## 링크

- [개발가이드](https://apick.app/dev_guide/data_building_register?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-building-register)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
