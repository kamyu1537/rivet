# Rivet

## 사용과 기여

제가 개인적으로 쓰려고 만든 에이전트 플러그인입니다. 취향에 맞으면 설치해서 사용하세요. 개선 제안은 이슈나 PR로 자유롭게 보내 주세요.

## 기능

- [workstyle](skills/workstyle/SKILL.md) 스킬이 [공통 작업 규칙](prompts/workstyle.md)을 읽습니다.

## 설치

Claude Code, Codex, Cursor, OMP, Antigravity를 지원합니다.

설치 후에는 새 세션을 시작하세요.

### Claude Code

```sh
claude plugin marketplace add kamyu1537/rivet
claude plugin install rivet@rivet
claude plugin list
```

### Codex

원격 마켓플레이스에서 설치합니다.

```sh
codex plugin marketplace add kamyu1537/rivet
codex plugin add rivet@rivet
codex plugin list --marketplace rivet
```

### Cursor

로컬 플러그인 폴더에 저장소를 clone하거나 내용을 복사합니다. 같은 경로가 있으면 내용과 변경 상태를 확인하고 덮어쓰지 않습니다. 외부 경로를 가리키는 심볼릭 링크는 쓰지 않습니다.

macOS와 Linux:

```sh
git clone https://github.com/kamyu1537/rivet.git ~/.cursor/plugins/local/rivet
```

Windows PowerShell:

```powershell
git clone https://github.com/kamyu1537/rivet.git "$env:USERPROFILE/.cursor/plugins/local/rivet"
```

Cursor에서 창을 다시 불러온 뒤 Customize에서 플러그인과 스킬을 확인합니다. GitHub 마켓플레이스로 설치한 경우에는 Update/Reinstall이 예전 커밋에 고정될 수 있으니, 위 로컬 폴더 설치를 쓴다. [공식 로컬 설치 문서](https://cursor.com/docs/plugins#test-plugins-locally)

### Antigravity

Antigravity CLI(`agy`)로 저장소에서 설치합니다.

```sh
agy plugin install https://github.com/kamyu1537/rivet
agy plugin list
```

### OMP

Oh-My-Pi의 `omp` 명령을 사용합니다.

```sh
omp plugin marketplace add kamyu1537/rivet
omp plugin install --scope user rivet@rivet
omp plugin list --json
```

## 개발과 검증

저장소에서 아래를 실행합니다.

```sh
pnpm install --frozen-lockfile
pnpm run validate
pnpm run test
```

## 업데이트

Claude Code, Codex, OMP는 각 마켓플레이스 업데이트 명령을 사용합니다. Antigravity는 같은 `agy plugin install` 명령으로 다시 설치합니다. Cursor는 `~/.cursor/plugins/local/rivet`에서 `git pull`한 뒤 창을 다시 불러옵니다. 공통 규칙은 다음 세션부터 적용됩니다.

### Codex 업데이트

Codex는 원격 마켓플레이스를 갱신한 뒤 플러그인을 설치합니다.

```sh
codex plugin marketplace upgrade rivet
codex plugin add rivet@rivet
```

1.3.1에서 로컬 전용 패키지로 설치했다면 `codex plugin marketplace remove rivet`으로 기존 등록을 해제합니다. 그다음 [Codex 설치](#codex) 명령을 실행합니다. 1.3.2부터는 Codex용 패키지를 따로 만들지 않습니다.
