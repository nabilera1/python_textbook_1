> **4부 클래식 행맨으로 자료구조 깊이 보기** · 심화 3차시 (전반 20분)  
> 핵심 개념: 딕셔너리(키·값), keys·values·items, get, 값 누적, 중첩 자료구조, 튜플, 여러 값 반환, 언패킹

## 학습 목표

1. 값으로 리스트를 가진 딕셔너리(중첩 자료구조)에서 원하는 값을 꺼낼 수 있다.
2. `get(키, 기본값)`과 `items()`로 딕셔너리를 안전하게 다루고 반복할 수 있다.
3. 함수에서 튜플로 값 두 개를 돌려주고 언패킹으로 나누어 받을 수 있다.

## 핵심 질문

> **"과일 문제 하나 내 줘"라고 하면, 컴퓨터는 어떻게 과일 단어만 골라 올까?**

카테고리 이름(키)으로 단어 목록(값)을 찾을 수 있게 **딕셔너리**에 담아 두면 됩니다.

## 행맨 속 딕셔너리

```python
WORD_BANK = {
    "동물": ["tiger", "rabbit", "penguin", "giraffe", "elephant"],
    "과일": ["apple", "banana", "orange", "grape", "watermelon"],
    "컴퓨터": ["python", "variable", "function", "computer", "algorithm"],
}

category = random.choice(list(WORD_BANK.keys()))   # ① 키 목록에서 하나: "과일"
word = random.choice(WORD_BANK[category])          # ② 그 키의 값(리스트)에서 하나: "grape"
```

```text
WORD_BANK ──"과일"──▶ ["apple", "banana", "orange", "grape", "watermelon"] ──[3]──▶ "grape"
   dict       키              값 = list                                    인덱스
```

**딕셔너리 안에 리스트**가 들어 있는 **중첩 구조**입니다. `WORD_BANK["과일"]`의 결과가 리스트이므로 거기에 다시 `random.choice()`, `append()`, `[0]`을 쓸 수 있습니다.

## 영단어 구조대의 딕셔너리와 비교

| | 영단어 구조대 `WORDS` | 클래식 행맨 `WORD_BANK` |
| --- | --- | --- |
| 모양 | `{"help": "도움", ...}` | `{"동물": ["tiger", ...], ...}` |
| 키 | 영단어 | 카테고리 |
| 값 | 뜻(문자열) | 단어 목록(리스트) |
| 쓰임 | 구조 성공 시 뜻 보여 주기 | 힌트로 카테고리 보여 주기 |

## 딕셔너리 문법 정리

| 문법 | 의미 | 예시 |
| --- | --- | --- |
| `d[k]` | 키로 값 꺼내기 (없으면 `KeyError`) | `WORD_BANK["동물"]` |
| `d.get(k, 기본값)` | 없으면 기본값 | `WORD_BANK.get("채소", [])` → `[]` |
| `d[k] = v` | 추가 또는 수정 | `record["승"] += 1` |
| `k in d` | 키가 있는가? | `"과일" in WORD_BANK` → `True` |
| `d.keys()` / `d.values()` / `d.items()` | 키들 / 값들 / (키, 값) 쌍들 | `for k, v in d.items():` |

## 실행 예시 – 전적 기록과 글자 빈도

```python
record = {"승": 0, "패": 0}
for result in [True, False, True, True]:
    if result:
        record["승"] += 1
    else:
        record["패"] += 1
print(" / ".join(f"{k} {v}" for k, v in record.items()))

freq = {}
for ch in "banana":
    freq[ch] = freq.get(ch, 0) + 1      # 처음 보는 글자는 0에서 시작
print(freq)
```

```text
승 3 / 패 1
{'b': 1, 'a': 3, 'n': 2}
```

`freq.get(ch, 0) + 1`은 "있으면 지금 값에 1을 더하고, 없으면 0에 1을 더한다"는 뜻입니다. 3부 8차시의 **글자 빈도 분석**과 같은 패턴입니다.

## 튜플 – 함수에서 값 두 개 돌려주기

```python
def choose_word():
    category = random.choice(list(WORD_BANK.keys()))
    word = random.choice(WORD_BANK[category])
    return category, word            # ("과일", "grape") 튜플

category, word = choose_word()       # 언패킹: 두 변수에 나눠 담기
```

영단어 구조대의 `play()`도 `return True, MAX_BATTERY - battery`로 **(성공 여부, 틀린 횟수)** 두 값을 돌려주었습니다(2부 5차시). 둘 다 튜플입니다.

| | 리스트 `[1, 2]` | 튜플 `(1, 2)` |
| --- | --- | --- |
| 수정 | ✅ `a[0] = 9` | ❌ `TypeError` |
| 쓰임 | 늘어나고 줄어드는 목록 | 바뀌면 안 되는 묶음, 함수의 여러 반환값 |

```python
a, b = 1, 2
a, b = b, a          # 튜플 언패킹으로 값 바꾸기
print(a, b)          # 2 1
```

## 실습 활동

1. **예상하기**: `WORD_BANK["동물"][-1]`의 값은? 먼저 쓰고 실행해 확인하세요.
2. **따라 하기**: `WORD_BANK`의 모든 카테고리와 단어 개수를 `items()`로 출력하세요.
3. **바꿔 보기**: `random.choice(WORD_BANK)`를 실행해 오류 메시지를 읽고, 왜 오류가 나는지 설명하세요.

## 도전 과제

| 수준 | 과제 |
| --- | --- |
| 기본 | 게임 시작 전에 카테고리를 사용자가 직접 고르게 하기 (없는 카테고리면 다시 묻기) |
| 응용 | 영단어 구조대처럼 값에 뜻을 함께 담아 `{"과일": [("apple", "사과"), ...]}`로 바꾸고, 승리 시 뜻을 보여 주기 (튜플 리스트) |
| 심화 | 전적을 카테고리별로 기록하는 `{"과일": {"승": 2, "패": 1}, ...}` 딕셔너리 속 딕셔너리를 만들고 표로 출력하기 |

## 확인 퀴즈

**1.** `WORD_BANK["과일"]`의 자료형은?  
① 문자열 ② 리스트 ③ 딕셔너리 ④ 튜플

**2.** `d = {"승": 3}`일 때 `d.get("패", 0)`의 결과는?  
① 3 ② 0 ③ None ④ KeyError

**3.** `random.choice(WORD_BANK)`가 오류인 까닭은?  
① 딕셔너리가 비어 있어서  
② 딕셔너리는 번호(인덱스)로 꺼낼 수 없어서  
③ random을 import하지 않아서  
④ 키가 한글이어서

**4.** `def f(): return 1, 2`일 때 `x = f()`의 `x` 값은?  
① 1 ② 2 ③ `[1, 2]` ④ `(1, 2)`

**5.** 글자 빈도를 셀 때 `freq[ch] = freq.get(ch, 0) + 1`에서 `0`의 역할은?  
① 처음 나온 글자의 시작 값  
② 빈도의 최댓값  
③ 오류가 나면 0으로 멈추기  
④ 첫 번째 글자의 번호

> 정답과 해설: [06-1-09. 4부 정답과 해설](https://github.com/nabilera1/python_textbook_1/blob/main/pages/06-1-09-answer.md)

## 교사용 메모

- 중첩 구조는 "서랍장(딕셔너리) → 서랍(키) → 서랍 안의 상자들(리스트)" 비유가 잘 통합니다. 코드 위에 화살표 그림(위 텍스트 그림)을 함께 그려 주세요.
- 3번 퀴즈는 오류 메시지 읽기 연습입니다. 실제로 `random.choice(WORD_BANK)`를 실행하면 `KeyError: 0` 같은 메시지가 나옵니다. "왜 0이라는 키를 찾았을까?"를 질문하면, `choice`가 내부적으로 번호로 꺼내려 한다는 것을 추론할 수 있습니다.
- 응용 과제의 튜플 리스트는 6차시 2차원 리스트(`records`)와 비교해 보게 하면 좋습니다.

## 자료 내려받기

| 자료 | 링크 |
| --- | --- |
| 응용 예제 `hangman_concepts.py` (STEP 4·5) | [보기](https://github.com/nabilera1/python_textbook_1/blob/main/source/hangman/hangman_concepts.py) · [내려받기(Raw)](https://raw.githubusercontent.com/nabilera1/python_textbook_1/main/source/hangman/hangman_concepts.py) |
| 학생 실습 노트북 (P4-5·P4-6) | [내려받기](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/part4_hangman.ipynb) · [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/student/part4_hangman.ipynb) |
