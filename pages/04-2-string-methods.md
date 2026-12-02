> **4부 클래식 행맨으로 자료구조 깊이 보기** · 심화 1차시 (후반 25분)  
> 핵심 개념: 문자열 인덱싱·슬라이싱, 메서드, 메서드 체이닝, 불변(immutable), f-string

## 학습 목표

1. 문자열 메서드로 사용자 입력을 다듬고 검사할 수 있다.
2. `join`, `count`, `center`, f-string으로 게임 화면을 꾸밀 수 있다.
3. 문자열은 수정할 수 없다(불변)는 성질을 설명하고 새 문자열을 만드는 방법을 쓸 수 있다.

## 핵심 질문

> **사용자가 `"  A "`라고 입력했다. 컴퓨터는 이것을 `"a"`와 같은 글자로 알아볼 수 있을까?**

## 행맨 속 문자열

```python
guess = input("알파벳 한 글자를 입력하세요: ").strip().lower()   # 공백 제거 → 소문자

if len(guess) != 1:
    print("⚠ 한 글자만 입력하세요.")
elif not guess.isalpha():
    print("⚠ 알파벳만 입력할 수 있어요.")
```

`strip()`이 돌려준 새 문자열에 바로 `lower()`를 이어 붙였습니다. 이렇게 점(`.`)으로 메서드를 잇는 것을 **메서드 체이닝**이라고 합니다. 순서대로 `"  A "` → `"A"` → `"a"`가 됩니다.

## 자주 쓰는 문자열 메서드

| 메서드 | 예시 | 결과 | 행맨에서 쓰는 곳 |
| --- | --- | --- | --- |
| `len(s)` | `len("tiger")` | `5` | 힌트 "5글자 단어" |
| `s[i]`, `s[a:b]` | `"tiger"[0]`, `"tiger"[1:3]` | `'t'`, `'ig'` | — |
| `x in s` | `"g" in "tiger"` | `True` | 맞음/틀림 판정 |
| `s.count(x)` | `"banana".count("a")` | `3` | "a가 3개 있어요" |
| `s.lower()` / `s.upper()` | `"Apple".upper()` | `'APPLE'` | 입력 정리 / 정답 공개 |
| `s.strip()` | `"  a \n".strip()` | `'a'` | 입력 정리 |
| `s.isalpha()` | `"7".isalpha()` | `False` | 입력 검사 |
| `sep.join(list)` | `" ".join(['a','_'])` | `'a _'` | 가린 단어 출력 |
| `s.split(sep)` | `"a,b".split(",")` | `['a', 'b']` | 확장: 파일에서 단어 읽기 |
| `s.find(x)` | `"tiger".find("z")` | `-1` | — |
| `s.replace(a, b)` | `"banana".replace("a", "_")` | `'b_n_n_'` | — |
| `s.startswith(x)` | `"yes".startswith("y")` | `True` | "다시 할까요?" 응답 |
| `s.center(n, ch)` | `"HI".center(8, "*")` | `'***HI***'` | 타이틀 장식 |

## 실행 예시

```python
word = "banana"
print(word[0], word[-1])        # 첫 글자, 마지막 글자
print(word[1:4])                # 1번~3번
print(word[::-1])               # 거꾸로
print(len(word), word.count("a"))
print("n" in word, "z" in word)
print(word.find("n"), word.find("z"))
print(word.replace("a", "_"))
print(" ".join(list(word)))
print("apple,banana,grape".split(","))
print(" HANGMAN ".center(30, "*"))
```

```text
b a
ana
ananab
6 3
True False
2 -1
b_n_n_
b a n a n a
['apple', 'banana', 'grape']
********** HANGMAN ***********
```

## 입력 검사 표로 정리하기

| 입력 | `strip().lower()` 후 | `len == 1` | `isalpha()` | 결과 |
| --- | --- | --- | --- | --- |
| `"k"` | `'k'` | ✅ | ✅ | 통과 |
| `"  K "` | `'k'` | ✅ | ✅ | 통과 |
| `"ab"` | `'ab'` | ❌ | | "한 글자만" |
| `"7"` | `'7'` | ✅ | ❌ | "알파벳만" |
| `""` (엔터) | `''` | ❌ | | "한 글자만" |
| `"가"` | `'가'` | ✅ | ✅ (!) | 통과 – 주의! |

마지막 줄을 보세요. `"가".isalpha()`는 `True`입니다. `isalpha()`는 **한글도 문자로 인정**하기 때문입니다. 영어 알파벳만 받으려면 영단어 구조대처럼 `g not in "abcdefghijklmnopqrstuvwxyz"`로 검사하거나, `guess.isascii() and guess.isalpha()`를 함께 써야 합니다. 이것이 3부 7차시에서 배운 **테스트로 오류 찾기**의 좋은 예입니다.

## 문자열은 고칠 수 없다 (불변)

```python
word = "tiger"
# word[0] = "T"            → TypeError: 'str' object does not support item assignment
word = "T" + word[1:]      # 새 문자열을 만들어 다시 담기
print(word)                # Tiger
```

## 실습 활동

1. **예상하기**: `"  PyThOn \n".strip().lower()`의 결과를 먼저 써 보고 실행해 확인하세요.
2. **따라 하기**: `word = "elephant"`일 때 `count`, `find`, `replace`를 각각 한 번씩 써서 결과를 출력하세요.
3. **바꿔 보기**: 위 입력 검사 표의 `"가"` 문제를 고쳐, 한글을 입력하면 "알파벳만"이 나오게 `get_guess()`를 수정하세요.

## 도전 과제

| 수준 | 과제 |
| --- | --- |
| 기본 | 승리 메시지에서 정답을 `word.upper()` 대신 `word.capitalize()`로 바꿔 보고 차이를 설명하기 |
| 응용 | `"apple,banana,grape,melon"` 같은 한 줄 문자열을 `split`으로 나눠 단어 리스트를 만들고 행맨 단어장에 쓰기 |
| 심화 | 사용자가 한 글자 대신 **단어 전체**를 입력하면 정답 여부를 바로 판정하는 기능 만들기 (`len(guess) == len(word)`) |

## 확인 퀴즈

**1.** `"  Q \n".strip().lower()`의 결과는?  
① `'Q'` ② `' q'` ③ `'q'` ④ `'q \n'`

**2.** `"banana".count("an")`의 결과는?  
① 1 ② 2 ③ 3 ④ 6

**3.** `"7".isalpha()`의 결과는?  
① True ② False ③ 7 ④ 오류

**4.** `" ".join(["a", "_", "_"])`의 결과는?  
① `'a__'` ② `'a _ _'` ③ `['a _ _']` ④ 오류

**5.** `"tiger".find("z")`의 결과는?  
① 0 ② None ③ 오류 ④ -1

> 정답과 해설: [06-1-09. 4부 정답과 해설](https://github.com/nabilera1/python_textbook_1/blob/main/pages/06-1-09-answer.md)

## 교사용 메모

- `"가".isalpha() == True`는 학생들이 가장 놀라는 지점입니다. 예상 → 실행 → "왜?"의 순서로 다루면 **문서(공식 설명)를 찾아보는 습관**으로 이어갈 수 있습니다.
- 메서드 체이닝은 오른쪽으로 갈수록 "앞의 결과"에 적용된다는 것을 화살표로 그려 주면 좋습니다: `"  A "` → `strip()` → `"A"` → `lower()` → `"a"`.
- `print(guess.lower)`처럼 괄호를 빠뜨리는 실수가 자주 나옵니다. 출력이 `<built-in method lower ...>`로 나오는 화면을 일부러 보여 주세요.

## 자료 내려받기

| 자료 | 링크 |
| --- | --- |
| 응용 예제 `hangman_concepts.py` (STEP 1) | [보기](https://github.com/nabilera1/python_textbook_1/blob/main/source/hangman/hangman_concepts.py) · [내려받기(Raw)](https://raw.githubusercontent.com/nabilera1/python_textbook_1/main/source/hangman/hangman_concepts.py) |
| 학생 실습 노트북 (P4-1) | [내려받기](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/part4_hangman.ipynb) · [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/student/part4_hangman.ipynb) |
