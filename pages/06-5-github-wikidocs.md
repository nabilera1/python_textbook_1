## 저장소 구조 (위키독스 연동 규칙)

위키독스에서 깃허브 권한을 승인하면 저장소, `README.md`, `TOC.md`, 첫 페이지, push 웹훅이 자동으로 만들어집니다. 이 자료는 그 틀에 맞춰 만들었습니다.

| 파일/폴더 | 역할 |
| --- | --- |
| `README.md` | 책 요약 (첫 번째 `#` 제목을 제외한 내용이 책 소개로 사용됨) |
| `TOC.md` | 목차. 2칸 들여쓰기 = 하위 페이지, 4칸 = 하위의 하위 |
| `pages/` | 실제 페이지 md 파일 |
| `index.html`, `site/` | 학습 사이트(https://nabilera1.github.io/python_textbook_1/). `pages/`의 원고와 `TOC.md`를 바로 읽으므로, 원고를 고쳐 올리면 사이트도 함께 바뀜 |
| `.nojekyll`, `404.html` | 깃허브 페이지 설정 파일과 주소를 찾지 못했을 때의 안내. **지우지 않기** (`.nojekyll`이 없으면 교재 화면이 열리지 않음) |
| `source/` | 게임 코드 (`word_rescue.py` 함수 버전, `word_rescue_nofunc.py` 함수 없는 버전, 차시별 단계 코드) |
| `source/examples/` | 학생 산출물 예시 6개 (과제 A·B × 상·중·하) |
| `source/solutions/` | 코딩 테스트 정답 코드 16개 |
| `source/hangman/` | 4부 클래식 행맨 코드와 응용 예제 |
| `notebooks/` | 차시별 실습 노트북 4가지 버전과 평가용 노트북 (내려받기·Colab 링크로 제공) |
| `web/` | 행맨 설명 페이지 HTML (htmlpreview 링크로 바로 보기) |
| `training/` | 5부 교사 연수 슬라이드(3시간·2시간 PPTX)·실습 노트북·ZIP |
| `assets/` | 그림과 수업 사진 (페이지에서 raw.githubusercontent.com 절대 주소로 표시) |
| `slides/`, `worksheets/`, `teacher/` | 내려받기용 PPT, 활동지, 교사 자료 (위키독스 페이지가 아니라 깃허브 링크로 제공) |

## md 작성 시 지킨 규칙

- 1레벨 `#` 제목은 **페이지 제목으로 자동 생성**되므로 페이지 본문에서 쓰지 않고 `##`부터 사용했습니다.
- 모든 제목(헤딩)의 **위아래에 빈 줄**을 넣었습니다. (빈 줄이 없으면 전자책 PDF 변환 오류)
- 위키독스는 페이지를 **제목 순으로 정렬**하므로 `00.`, `01차시.`처럼 **제목에 번호**를 붙였습니다.
- 페이지 파일 이름은 영문으로 만들었습니다. 내려받기용 자료는 `lesson차시_내용`(차시별 자료), `word_rescue`(기준 게임 코드), `task과제_수준`(산출물 예시)처럼 짧고 뜻이 드러나게 지었습니다.

## 이번 개정에서 바뀐 것 (『파이썬 텍스트 게임 코딩 실습』)

| 구분 | 내용 |
| --- | --- |
| 책 제목 | 『영단어 구조대(New HangMan Game)』 → **『파이썬 텍스트 게임 코딩 실습』** (영단어 구조대는 1~3부 게임 이름으로 유지) |
| 새 부 | **04. 4부 클래식 행맨으로 자료구조 깊이 보기** (04-hangman ~ 04-6), **05. 5부 교사 연수** (05-training ~ 05-6) |
| 부록 번호 | 04 부록 → **06 부록**. 파일 이름도 `04-…` → `06-…`로 바뀜 (06-1 정답, 06-2 루브릭, 06-3 활동지, 06-4 문법 카드, 06-5 연동 안내, 06-6 산출물, 06-7 수업 모형) |
| 옮긴 페이지 | `04-3-teacher-training.md` → 5부 05-1~05-6에 나누어 새로 구성 |
| 추가 페이지 | `06-1-09-answer.md` 4부 정답과 해설 |
| 삭제 | 목차에 없던 예전 페이지 25개, `downloads/` 폴더, 파일 이름이 `new_`로 시작하는 예전 코드·PPT·활동지, 쓰지 않는 예전 그림(`fig1`~`fig6`) |
| 추가 폴더 | `source/hangman/`, `notebooks/`, `web/`, `training/`, 수업 사진 3장(`assets/photo-*.jpg`) |
| 실습 노트북 | `notebooks/student`, `teacher`, `autograde/student`, `autograde/teacher` (1~8차시 + 4부, 각 9개), `notebooks/assessment` 평가용 2개. 예전 `hangman_practice*.ipynb`는 `part4_hangman.ipynb`로 바뀜 |
| 연수 슬라이드 | `training/teacher_training_2h.pptx` (2시간 과정) 추가 |
| 새 페이지 | `00-4-notebooks.md` 실습 노트북 사용법 |
| 디자인 정리 | 이모지·장식 기호 제거, 수업 사진은 1장(소개 페이지·연수 PPT 표지)만 사용, 배지 이미지를 글자 링크로 변경 |
| 학습 보강 | 실습 노트북에 단계 힌트(학습용)·해설(교사용)·오늘의 정리·스스로 점검 추가, 평가용 교사용에 문항별 해설 추가 |
| 저장소 주소 | `nabilera1/highschool_unit3_programming` → **`nabilera1/python_textbook_1`** (모든 링크 변경) |

위키독스에 예전 페이지(특히 `04. 부록` 아래 페이지)가 남아 있으면, push 후 위키독스 편집 화면에서 삭제하세요.

## 올리는 방법

새 저장소 주소는 **https://github.com/nabilera1/python_textbook_1** 입니다. 모든 페이지·노트북·슬라이드의 링크가 이 주소로 되어 있습니다.

```bash
git clone https://github.com/nabilera1/python_textbook_1.git
cd python_textbook_1
# 내려받은 ZIP의 python_textbook_1 폴더 안 파일을 모두 이 폴더로 복사한 뒤
git add .
git commit -m "파이썬 텍스트 게임 코딩 실습: 1~5부, 실습 노트북, 교사 연수 자료"
git push origin main
```

> 저장소를 새로 만들었다면 GitHub에서 **Public**(공개)으로 만들어야 위키독스 연동, 사진·배지 표시, Colab 열기, 내려받기 링크가 모두 동작합니다. 기본 브랜치 이름은 `main`이어야 합니다.

### 위키독스 연동 주소 바꾸기

1. 위키독스 책 관리 → **깃허브 연동** 설정에서 저장소를 `nabilera1/python_textbook_1`로 바꿉니다.
2. **동기화**를 실행해 TOC.md 기준으로 페이지를 다시 가져옵니다.
3. 예전 저장소(`highschool_unit3_programming`)는 보관(Archive)하거나, README에 새 주소 안내를 남겨 두면 예전 링크로 들어온 사람도 길을 찾을 수 있습니다.

push하면 웹훅이 위키독스에 동기화합니다. 위키독스가 자동으로 만든 첫 페이지 파일이 남아 있다면 `TOC.md`에서 빠져 있는지 확인하세요.

## 링크 규칙

- 소스코드·PPT·활동지 링크는 위키독스에서도 동작하도록 **깃허브 절대 주소**를 사용했습니다.
- PPTX·ZIP은 `github.com/…/raw/main/…` 주소라서 **누르면 바로 내려받기**가 됩니다. `.ipynb`는 브라우저가 글자로 보여 줄 수 있어 **Colab에서 열기** 링크를 함께 두었습니다.
- 소개 페이지의 사진은 `raw.githubusercontent.com` 주소를 씁니다. push 전에는 위키독스 미리보기에 사진이 보이지 않을 수 있습니다.
- 기본 브랜치를 `main`으로 가정했습니다. 다른 이름이면 링크의 `/main/`을 바꿔야 합니다.
- 저장소 주소: https://github.com/nabilera1/python_textbook_1
