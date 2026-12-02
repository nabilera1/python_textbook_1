> **4부 클래식 행맨으로 자료구조 깊이 보기** · 심화 1차시 (전반 25분)  
> 핵심 개념: 문제 분해, 함수, 호출 관계, 게임 루프, 상태(자료)

## 학습 목표

1. 클래식 행맨 코드를 함수 단위로 나누어 각 함수가 하는 일을 설명할 수 있다.
2. 게임 한 판의 흐름(상태 출력 → 입력 → 판정 → 승패 검사)을 순서도로 나타낼 수 있다.
3. 영단어 구조대와 행맨이 같은 알고리즘을 서로 다른 자료로 표현했음을 비교할 수 있다.

## 핵심 질문

> **처음 보는 100줄짜리 코드를 만났을 때, 어디서부터 읽어야 할까?**

답은 **맨 아래 `main()`부터, 함수 이름부터** 읽는 것입니다. 함수 안쪽을 다 이해하지 않아도 "무엇을 받아서 무엇을 돌려주는지"만 알면 전체 그림이 보입니다. (1부 4차시의 함수 비교 수업과 같은 방법입니다.)

## 함수 구조 한눈에 보기

```text
main ── play_one_game ─┬─ choose_word      (카테고리, 단어) 튜플 반환
   │                   ├─ show_status ──── make_display   가린 단어 "a p p _ _"
   │                   └─ get_guess        올바른 알파벳 한 글자 반환
   └─ record {"승": 0, "패": 0}  전적 딕셔너리
```

| 함수 | 받는 값 | 돌려주는 값 | 하는 일 | 핵심 자료구조 |
| --- | --- | --- | --- | --- |
| `choose_word()` | 없음 | `(category, word)` | 카테고리와 단어를 무작위로 고르기 | dict, list, tuple |
| `make_display(word, correct_letters)` | 단어, 맞힌 글자 집합 | `"a p p _ _"` | 맞힌 글자만 보여 주기 | list 컴프리헨션, str.join |
| `get_guess(already_guessed)` | 이미 말한 글자 집합 | `"k"` | 올바른 입력이 들어올 때까지 반복 | str 메서드, set |
| `show_status(word, correct, wrong)` | 단어, 두 집합 | 없음 (출력만) | 그림·단어·틀린 글자·남은 기회 출력 | list 인덱싱, f-string |
| `play_one_game()` | 없음 | `True` / `False` | 한 판 진행, 승패 반환 | set, add, issubset |
| `main()` | 없음 | 없음 | 여러 판 반복, 전적 관리 | dict |

## 게임 한 판의 흐름

```text
        ┌────────────────────┐
        │ choose_word()       │  카테고리·단어 고르기
        └─────────┬──────────┘
                  ▼
   ┌──────▶ show_status()          그림 + 가린 단어 + 틀린 글자
   │              ▼
   │        get_guess()            알파벳 한 글자 입력 (검사 통과할 때까지)
   │              ▼
   │        guess in word ?  ──예──▶ correct_letters.add(guess)
   │              │아니오
   │              ▼
   │        wrong_letters.add(guess)
   │              ▼
   │        모두 맞혔나? ─────예────▶ 🎉 승리 (return True)
   │              │아니오
   │              ▼
   │        6번 틀렸나? ──────예────▶ 💀 패배 (return False)
   │              │아니오
   └──────────────┘
```

## 핵심 코드 – play_one_game()

```python
def play_one_game():
    """게임 한 판을 진행하고, 이기면 True / 지면 False를 반환한다."""
    category, word = choose_word()                   # 튜플 언패킹
    correct_letters = set()                          # 맞힌 글자 집합
    wrong_letters = set()                            # 틀린 글자 집합

    print("\n" + " 행맨 게임 ".center(30, "="))
    print(f"힌트 : [{category}] {len(word)}글자 단어")

    while True:
        show_status(word, correct_letters, wrong_letters)

        guess = get_guess(correct_letters | wrong_letters)   # 합집합

        if guess in word:
            correct_letters.add(guess)
            print(f"⭕ 정답! '{guess}'가 {word.count(guess)}개 있어요.")
        else:
            wrong_letters.add(guess)
            print(f"❌ '{guess}'는 없어요.")

        if set(word).issubset(correct_letters):      # 승리 조건
            show_status(word, correct_letters, wrong_letters)
            print(f"\n🎉 승리! 정답은 '{word.upper()}' 입니다.")
            return True

        if len(wrong_letters) == MAX_WRONG:          # 패배 조건
            show_status(word, correct_letters, wrong_letters)
            print(f"\n💀 패배... 정답은 '{word.upper()}' 였습니다.")
            return False
```

`while True:`는 "끝없이 반복"이지만, 안에 있는 두 개의 `return`이 반복을 끝내는 **출구**입니다. 영단어 구조대의 `while battery > 0:`처럼 조건에 종료를 맡길 수도 있고, 행맨처럼 `return`에 맡길 수도 있습니다.

## 추적표로 따라가기

단어가 `"apple"`이고 `a → z → p → l → e` 순서로 입력했을 때 자료의 변화입니다.

| 입력 | `guess in word` | `correct_letters` | `wrong_letters` | 화면의 단어 | 승리? |
| --- | --- | --- | --- | --- | --- |
| (시작) | | `set()` | `set()` | `_ _ _ _ _` | |
| `a` | True | `{'a'}` | `set()` | `a _ _ _ _` | |
| `z` | False | `{'a'}` | `{'z'}` | `a _ _ _ _` | |
| `p` | True | `{'a','p'}` | `{'z'}` | `a p p _ _` | |
| `l` | True | `{'a','p','l'}` | `{'z'}` | `a p p l _` | |
| `e` | True | `{'a','p','l','e'}` | `{'z'}` | `a p p l e` | ✅ |

`apple`은 다섯 글자지만 **네 번만 맞히면** 이깁니다. `p`가 두 번 나오기 때문입니다. 이 사실은 04-4 집합에서 다시 다룹니다.

## 실습 활동

1. **따라 하기**: `hangman.py`를 내려받아 실행하고 한 판을 끝까지 해 보세요. 이기는 판과 지는 판을 모두 경험해 보세요.
2. **예상하기**: 단어가 `"banana"`이고 `b → x → a → n` 순서로 입력하면 몇 번째 입력에서 이길까요? 추적표를 그려 확인해 보세요.
3. **바꿔 보기**: 맨 아래의 `main()`을 `play_one_game()` 한 줄로 바꾸면 무엇이 달라질까요?

## 도전 과제

| 수준 | 과제 |
| --- | --- |
| 기본 | `WORD_BANK`에 "스포츠" 카테고리와 단어 5개를 추가하고 실행해 보기 |
| 응용 | 영단어 구조대처럼 그림 대신 배터리 `■■■■□□`로 남은 기회를 보여 주도록 `show_status()` 고치기 |
| 심화 | `while True:` 대신 `while len(wrong_letters) < MAX_WRONG:`를 쓰도록 `play_one_game()`을 바꾸고, 두 방식의 장단점을 비교해 설명하기 |

## 확인 퀴즈

**1.** `play_one_game()`이 돌려주는 값의 자료형은?  
① 문자열 ② 정수 ③ 불(True/False) ④ 집합

**2.** `while True:` 반복을 끝내는 것은?  
① break ② return ③ input ④ print

**3.** 단어가 `"tiger"`일 때, 하나도 틀리지 않는다면 최소 몇 번 입력해야 이길까?  
① 4번 ② 5번 ③ 6번 ④ 7번

**4.** 다음 중 **출력만 하고 아무것도 돌려주지 않는** 함수는?  
① `choose_word()` ② `make_display()` ③ `show_status()` ④ `get_guess()`

**5.** 이기는 조건과 지는 조건을 검사하는 순서를 바꾸어 패배 검사를 먼저 하면 생길 수 있는 문제는?  
① 마지막 글자를 맞힌 순간인데도 패배가 출력될 수 있다  
② 문제가 생기지 않는다(두 조건은 동시에 참이 될 수 없다)  
③ 승리가 두 번 출력된다  
④ 무한 반복이 된다

> 정답과 해설: [06-1-09. 4부 정답과 해설](https://github.com/nabilera1/python_textbook_1/blob/main/pages/06-1-09-answer.md)

## 교사용 메모

- 코드를 처음부터 끝까지 읽히기보다, **함수 표를 먼저 채우게** 하면 학생들이 길을 잃지 않습니다. 빈 표(함수 이름만 있는)를 나눠 주고 짝과 "받는 값 / 돌려주는 값"을 채우게 하세요.
- 5번 퀴즈는 토론 거리입니다. 맞힌 글자는 `wrong_letters`를 늘리지 않으므로 두 조건이 동시에 참이 되는 일은 없습니다. "왜 동시에 참이 될 수 없는가?"를 근거로 설명하게 하면 조건 분석 연습이 됩니다.
- 수업 도입에 [설명 페이지](https://htmlpreview.github.io/?https://github.com/nabilera1/python_textbook_1/blob/main/web/hangman_guide.html)의 웹 데모를 함께 플레이하면, 오른쪽 변수 패널에서 집합이 바뀌는 모습을 미리 보여 줄 수 있습니다.

## 자료 내려받기

| 자료 | 링크 |
| --- | --- |
| 완성 코드 `hangman.py` | [보기](https://github.com/nabilera1/python_textbook_1/blob/main/source/hangman/hangman.py) · [내려받기(Raw)](https://raw.githubusercontent.com/nabilera1/python_textbook_1/main/source/hangman/hangman.py) |
| 설명 페이지 | [바로 보기](https://htmlpreview.github.io/?https://github.com/nabilera1/python_textbook_1/blob/main/web/hangman_guide.html) |
| 학생 실습 노트북 | [내려받기](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/part4_hangman.ipynb) · [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/student/part4_hangman.ipynb) |
