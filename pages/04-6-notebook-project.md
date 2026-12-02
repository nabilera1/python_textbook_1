> **4부 클래식 행맨으로 자료구조 깊이 보기** · 심화 3차시 (후반 30분)  
> 핵심 개념: 함수 조립, 단위 테스트(함수 하나씩 확인), 확장 설계

## 학습 목표

1. 실습 노트북의 빈칸을 채워 행맨 함수를 하나씩 완성하고 조립할 수 있다.
2. 함수를 만들 때마다 기대 결과와 비교해 바로 확인(테스트)할 수 있다.
3. 확장 과제 하나를 골라 필요한 자료구조를 정하고 기능을 추가할 수 있다.

## 실습 노트북 준비하기

| 방법 | 순서 |
| --- | --- |
| ☁️ **Google Colab** (설치 없음, 권장) | 아래 [Open in Colab] 버튼 → 구글 로그인 → [드라이브에 사본 저장] → 셀을 위에서부터 실행 |
| 💻 **내 컴퓨터** (VS Code, Jupyter) | [내려받기] → VS Code에서 `.ipynb` 열기 → 커널로 Python 선택 → 실행 |

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/student/part4_hangman.ipynb) [![Jupyter 학습용 노트북](https://img.shields.io/badge/Jupyter-%ED%95%99%EC%8A%B5%EC%9A%A9%20%EB%85%B8%ED%8A%B8%EB%B6%81-F37626?style=for-the-badge&logo=jupyter&logoColor=white)](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/part4_hangman.ipynb) [![자동채점 노트북](https://img.shields.io/badge/%EC%9E%90%EB%8F%99%EC%B1%84%EC%A0%90-%EB%85%B8%ED%8A%B8%EB%B6%81-2F6F4F?style=for-the-badge&logo=jupyter&logoColor=white)](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/student/part4_hangman.ipynb)

> 💡 VS Code에서 처음 열면 "ipykernel을 설치할까요?"라고 묻습니다. [설치]를 누르면 됩니다. 실습실 PC에 설치가 막혀 있다면 Colab을 쓰세요.

## 노트북 네 가지 버전

| 버전 | 폴더 | 누가 | 특징 |
| --- | --- | --- | --- |
| 📓 학습용 | `notebooks/student/` | 학생 | `...` 빈칸 + `# 기대 결과` 주석 |
| 🤖 자동채점 · 학습용 | `notebooks/autograde/student/` | 학생 | 실습마다 **🤖 채점** 칸 → ✅/❌와 점수, 맨 아래 점수표 |
| 🔑 교사용 | `notebooks/teacher/` | 교사 | 정답이 모두 채워짐 |
| 🔑 자동채점 · 교사용 | `notebooks/autograde/teacher/` | 교사 | 정답 + 채점 칸 → [모두 실행]하면 100점 (채점 기준 확인용) |

자세한 사용법은 [00-4. 실습 노트북 사용법](https://github.com/nabilera1/python_textbook_1/blob/main/pages/00-4-notebooks.md)에 있습니다.

## 4부 노트북 구성 (`part4_hangman.ipynb`, 100점)

| 실습 | 내용 | 자료구조 | 배점 |
| --- | --- | --- | --- |
| P4-1 | 입력 다듬기와 검사 `check_guess()` (한글 `isalpha()` 함정 포함) | 문자열 메서드 | 15 |
| P4-2 | 가린 단어 `make_display()` | 리스트 컴프리헨션 | 15 |
| P4-3 | 승리 판정 `is_win()` | 집합 `issubset` | 15 |
| P4-4 | 한 판 진행 `play_sets()` | 집합 두 개, 합집합 | 20 |
| P4-5 | `choose_word()` | 딕셔너리, 튜플 | 10 |
| P4-6 | 전적 기록 `tally()` | 딕셔너리 | 10 |
| P4-7 | 힌트 `hint()` | 차집합, 정렬 | 15 |
| ▶️ | 만든 함수로 **직접 플레이** (`play_game()` 주석 해제) | 조립 | – |

## 조립 순서 – 작은 것부터 확인하며

```text
P4-1 check_guess   → 🤖 채점 ✅
P4-2 make_display  → 🤖 채점 ✅
P4-3 is_win        → 🤖 채점 ✅
P4-4 play_sets     → P4-3의 is_win을 다시 사용
P4-5~P4-7          → 🤖 채점 ✅
▶️  play_game()     → 위 함수를 모두 조립해 input()으로 플레이
```

> 🧪 **하나 만들고 하나 확인하기**: 함수를 모두 만든 뒤 한꺼번에 실행하면 오류가 어디서 났는지 찾기 어렵습니다. 1부 4차시 함수 비교 수업의 "실험 B(따로 시험하기)"와 같은 이유입니다.

## 확장 과제 – 하나 골라 도전하기

| 번호 | 과제 | 쓰는 자료구조·문법 | 난이도 |
| --- | --- | --- | --- |
| 1 | **난이도 선택**: 쉬움(오답 8번) / 어려움(오답 4번) | 변수, 입력, 조건문 | ⭐ |
| 2 | **힌트 기능**: `?` 입력 시 못 맞힌 글자 하나 공개, 기회 1번 차감 | 차집합, `random.choice` | ⭐⭐ |
| 3 | **단어 맞히기**: 단어 전체를 입력하면 한 번에 판정 | 문자열 길이, 비교 | ⭐⭐ |
| 4 | **점수제**: 남은 기회 × 10 + 단어 길이 × 5점을 누적 | 딕셔너리, 산술 | ⭐⭐ |
| 5 | **파일에서 단어 읽기**: `words.txt`를 읽어 단어장 만들기 | `open()`, `split()`, 리스트 | ⭐⭐⭐ |

### 확장 과제 2 힌트 기능 – 설계 예시

```python
if guess == "?":
    remain = set(word) - correct_letters          # 아직 못 맞힌 글자
    hint = random.choice(sorted(remain))           # 집합 → 정렬된 리스트 → 하나 고르기
    correct_letters.add(hint)
    wrong_letters.add("?" + hint)                  # 기회 1번 차감 (틀린 글자로 표시)
    print(f"💡 힌트: '{hint}'")
```

> ⚠️ 지금의 `get_guess()`는 `?`를 "알파벳만 입력"으로 걸러 냅니다. `if guess == "?": return guess`를 검사 앞에 넣어 함께 고쳐야 합니다.

> 생각해 보기: 마지막 줄처럼 `wrong_letters`에 `"?e"` 같은 표시를 넣으면 오답 수는 늘지만 틀린 글자 목록에 이상한 값이 보입니다. 오답 수를 따로 세는 변수를 둘까요, 아니면 이대로 둘까요? 각각의 장단점을 적어 보세요.

## 프로젝트 기록표

| 항목 | 내 계획 |
| --- | --- |
| 고른 확장 과제 | |
| 새로 필요한 자료(변수)와 자료구조 | |
| 고쳐야 할 함수 | |
| 테스트할 입력 3가지 (정상·경계·예외) | |
| 짝의 피드백 | |

## 교사용 메모

- 마지막 ▶️ `play_game()`은 `input()`을 쓰므로 Colab·VS Code에서 입력 칸이 나타납니다. 셀이 멈춘 것처럼 보이면 입력 칸을 찾게 안내하세요. 실습 P4-1~P4-7은 `input()` 없이 함수만 만들어 자동채점됩니다.
- 확장 과제는 3부 8차시 프로젝트와 같은 루브릭(부록 06-2)으로 평가할 수 있습니다. 4부를 수행평가로 쓰는 경우 "자료구조 선택 이유 설명" 항목을 추가하는 것을 권합니다.
- 교사용 노트북은 학생에게 배포하지 말고, 수업 후 해설용으로만 쓰세요. 수행평가로 쓰려면 [평가용 노트북](https://github.com/nabilera1/python_textbook_1/blob/main/pages/00-4-notebooks.md)을 사용하세요.

## 자료 내려받기

| 자료 | 링크 |
| --- | --- |
| 학습용 노트북 | [내려받기](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/part4_hangman.ipynb) · [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/student/part4_hangman.ipynb) |
| 자동채점 노트북 | [내려받기](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/student/part4_hangman.ipynb) · [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/autograde/student/part4_hangman.ipynb) |
| 교사용 정답 | [정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/teacher/part4_hangman.ipynb) · [자동채점 정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/teacher/part4_hangman.ipynb) |
| 완성 코드 `hangman.py` | [보기](https://github.com/nabilera1/python_textbook_1/blob/main/source/hangman/hangman.py) · [내려받기(Raw)](https://raw.githubusercontent.com/nabilera1/python_textbook_1/main/source/hangman/hangman.py) |
| 설명 페이지 | [바로 보기](https://htmlpreview.github.io/?https://github.com/nabilera1/python_textbook_1/blob/main/web/hangman_guide.html) |
