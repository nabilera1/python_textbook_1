> **4부 클래식 행맨으로 자료구조 깊이 보기** · 심화 2차시 (전반 25분)  
> 핵심 개념: 리스트 인덱싱, 여러 줄 문자열, append·insert·remove·pop, sorted·sort, 리스트 컴프리헨션, random

## 학습 목표

1. 오답 수를 인덱스로 사용해 리스트에서 알맞은 그림을 꺼낼 수 있다.
2. for 문 + `append`로 만든 리스트를 **리스트 컴프리헨션** 한 줄로 바꿔 쓸 수 있다.
3. `sorted()`와 `sort()`의 차이를 설명할 수 있다.

## 핵심 질문

> **틀린 횟수에 따라 그림 7장 중 하나를 보여 주려면 `if`문이 몇 개 필요할까?**

정답은 **0개**입니다. 그림을 순서대로 리스트에 넣어 두면 `HANGMAN_PICS[틀린 횟수]` 하나로 끝납니다.

## ① 그림 목록 – 오답 수가 곧 인덱스

```python
HANGMAN_PICS = [
    """
     +---+
     |   |
         |
         |
    =========""",
    """
     +---+
     |   |
     O   |
         |
    =========""",
    # ... 모두 7장 (0번 = 빈 교수대, 6번 = 완성)
]
MAX_WRONG = len(HANGMAN_PICS) - 1      # 6

print(HANGMAN_PICS[len(wrong_letters)])   # 2번 틀렸으면 [2]번 그림
```

| `len(wrong_letters)` | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 그림 | 빈 교수대 | 머리 | 몸통 | 왼팔 | 오른팔 | 왼다리 | 오른다리 (패배) |

그림을 하나 더 넣으면 `MAX_WRONG`도 **자동으로 7**이 됩니다. 값을 직접 쓰지 않고 `len()`으로 계산해 두면 고칠 곳이 한 곳으로 줄어듭니다.

> 💡 그림 속 `\`는 파이썬에서 특별한 뜻(이스케이프)이 있어서 `\\`로 두 번 써야 화면에 하나가 나옵니다. 문자열 앞에 `r`을 붙인 `r"""..."""`(raw 문자열)을 쓰면 한 번만 써도 됩니다.

## ② 가린 단어 만들기 – for 문 vs 리스트 컴프리헨션

```python
word = "apple"
correct_letters = {"a", "p"}

# 기본형: for + append
shown = []
for ch in word:
    if ch in correct_letters:
        shown.append(ch)
    else:
        shown.append("_")

# 행맨에서 쓴 방식: 리스트 컴프리헨션
shown = [ch if ch in correct_letters else "_" for ch in word]

print(" ".join(shown))      # a p p _ _
```

리스트 컴프리헨션을 읽는 순서는 **가운데 → 앞**입니다.

```text
[ ch if ch in correct_letters else "_"   for ch in word ]
  └──── ② 각 글자로 무엇을 만들까 ────┘   └ ① 글자를 하나씩 ┘
```

영단어 구조대의 `make_board()`(1부 3차시)는 기본형으로 썼고, 행맨의 `make_display()`는 컴프리헨션으로 썼습니다. **결과는 똑같습니다.** 처음에는 기본형으로 쓰고, 익숙해지면 컴프리헨션으로 바꿔 보세요.

## ③ 리스트 메서드 응용

```python
fruits = ["apple", "banana", "grape"]
fruits.append("melon")          # 맨 뒤 추가
fruits.insert(1, "kiwi")        # 1번 위치에 추가
print(fruits)
fruits.remove("banana")         # 값으로 삭제
last = fruits.pop()             # 맨 뒤 꺼내기
print(fruits, last)

nums = [5, 2, 9, 1]
print(sorted(nums), nums)       # sorted: 새 리스트, 원본 유지
nums.sort(reverse=True)         # sort: 원본 변경
print(nums)
```

```text
['apple', 'kiwi', 'banana', 'grape', 'melon']
['apple', 'kiwi', 'grape'] melon
[1, 2, 5, 9] [5, 2, 9, 1]
[9, 5, 2, 1]
```

> ⚠️ `nums = nums.sort()`라고 쓰면 `nums`가 `None`이 됩니다. `sort()`는 원본을 바꾸고 아무것도 돌려주지 않기 때문입니다.

## ④ random과 리스트

```python
import random
words = ["tiger", "rabbit", "penguin"]
print(random.choice(words))     # 하나 고르기
random.shuffle(words)           # 순서 섞기 (원본 변경)
print(words)
print(random.sample(words, 2))  # 겹치지 않게 2개 고르기
```

## 실습 활동

1. **예상하기**: `[ch.upper() for ch in "cat"]`의 결과를 먼저 쓰고 실행해 확인하세요.
2. **바꿔 보기**: 아래 for 문을 리스트 컴프리헨션 한 줄로 바꾸세요.

   ```python
   lengths = []
   for w in ["tiger", "rabbit", "penguin"]:
       lengths.append(len(w))
   ```

3. **따라 하기**: `HANGMAN_PICS`에 그림 하나(예: 얼굴 표정)를 더 넣고 `MAX_WRONG`이 7로 바뀌는지 확인하세요.

## 도전 과제

| 수준 | 과제 |
| --- | --- |
| 기본 | 틀린 글자를 `sorted()`로 정렬하지 않고 출력하면 어떻게 보이는지 확인하고, 정렬이 필요한 이유 쓰기 |
| 응용 | `[w for w in words if len(w) <= 5]`처럼 조건이 있는 컴프리헨션으로 '쉬움(5글자 이하)' 단어만 고르는 난이도 기능 만들기 |
| 심화 | 그림 리스트 대신 `"■" * 남은기회 + "□" * 쓴기회` 문자열로 그리는 방식과 비교해, 어느 쪽이 확장(그림 바꾸기, 칸 수 바꾸기)에 유리한지 설명하기 |

## 확인 퀴즈

**1.** `HANGMAN_PICS`에 그림이 7장 있을 때 `len(HANGMAN_PICS) - 1`의 값은?  
① 5 ② 6 ③ 7 ④ 8

**2.** `[ch if ch in {"t"} else "_" for ch in "tiger"]`의 결과는?  
① `['t', '_', '_', '_', '_']` ② `'t _ _ _ _'` ③ `['t']` ④ `['_', 'i', 'g', 'e', 'r']`

**3.** `nums = [3, 1, 2]`일 때 `print(sorted(nums), nums)`의 결과는?  
① `[1, 2, 3] [1, 2, 3]` ② `[1, 2, 3] [3, 1, 2]` ③ `None [1, 2, 3]` ④ `[3, 2, 1] [3, 1, 2]`

**4.** 리스트 맨 뒤에 값을 추가하는 메서드는?  
① `add()` ② `insert()` ③ `append()` ④ `push()`

**5.** `fruits = ["a", "b", "c"]`에서 `fruits.pop()`을 실행한 뒤 `fruits`는?  
① `["a", "b"]` ② `["b", "c"]` ③ `["a", "b", "c"]` ④ `[]`

> 정답과 해설: [06-1-09. 4부 정답과 해설](https://github.com/nabilera1/python_textbook_1/blob/main/pages/06-1-09-answer.md)

## 교사용 메모

- 컴프리헨션은 "가운데 → 앞" 읽기 순서를 화살표로 그려 주는 것이 효과적입니다. 기본형과 나란히 놓고 **같은 색으로 대응되는 부분을 표시**하게 하세요.
- 중학생이나 처음 배우는 학생에게는 컴프리헨션을 강요하지 않아도 됩니다. 기본형으로 정확히 쓰는 것이 우선입니다.
- `sorted`/`sort` 차이는 "사진을 복사해서 정리(sorted)" vs "원본 앨범을 정리(sort)"로 비유하면 잘 이해합니다.

## 자료 내려받기

| 자료 | 링크 |
| --- | --- |
| 응용 예제 `hangman_concepts.py` (STEP 2) | [보기](https://github.com/nabilera1/python_textbook_1/blob/main/source/hangman/hangman_concepts.py) · [내려받기(Raw)](https://raw.githubusercontent.com/nabilera1/python_textbook_1/main/source/hangman/hangman_concepts.py) |
| 학생 실습 노트북 (P4-2) | [내려받기](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/part4_hangman.ipynb) · [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/student/part4_hangman.ipynb) |
