"""
=====================================================
  행맨 게임 속 자료구조 · 메서드 응용 예제
  파이썬 텍스트 게임 코딩 실습 · 4부
  - 각 STEP은 hangman.py의 어느 부분에 쓰였는지 표시
  - 파일 전체를 실행하면 모든 예제 결과가 순서대로 출력됨
  - 수업·연수 목적으로 자유롭게 사용하시면 됩니다.
    김동균(nabilera1@naver.com)
    블로그 : https://blog.naver.com/nabilera1/100020953719
=====================================================
"""

import random


def title(text):
    print("\n" + f" {text} ".center(50, "="))


# ===================================================
# STEP 1. 문자열(str)
#   hangman.py : get_guess(), make_display(), 승리 메시지
# ===================================================
title("STEP 1. 문자열")

word = "banana"

# 1-1 인덱싱과 슬라이싱
print(word[0], word[-1])        # b a   (첫 글자, 마지막 글자)
print(word[1:4])                # ana   (1번~3번 인덱스)
print(word[::-1])               # ananab (거꾸로)

# 1-2 길이와 개수 세기  → 행맨: "'a'가 3개 있어요"
print(len(word))                # 6
print(word.count("a"))          # 3

# 1-3 in 연산자  → 행맨: if guess in word
print("n" in word, "z" in word) # True False

# 1-4 대소문자 변환  → 행맨: 입력을 lower(), 정답 공개는 upper()
print("PyThOn".lower(), "python".upper(), "python".capitalize())

# 1-5 공백 제거  → 행맨: input().strip()
raw = "   a  \n"
print(f"[{raw}] → [{raw.strip()}]")

# 1-6 문자 종류 검사  → 행맨: guess.isalpha()
for s in ["a", "7", "가", "ab", "!"]:
    print(f"{s!r:5} isalpha={s.isalpha()}  isdigit={s.isdigit()}")

# 1-7 find / index / replace
print(word.find("n"))           # 2  (처음 나오는 위치)
print(word.find("z"))           # -1 (없으면 -1)
print(word.replace("a", "_"))   # b_n_n_

# 1-8 split / join  → 행맨: " ".join(shown)
letters = list(word)            # ['b','a','n','a','n','a']
print(" ".join(letters))        # b a n a n a
print("-".join(["2026", "11", "30"]))
print("apple,banana,grape".split(","))

# 1-9 startswith / endswith  → 행맨: again.startswith("y")
print("yes".startswith("y"), "python.py".endswith(".py"))

# 1-10 center / f-string  → 행맨: 타이틀 출력, 남은 기회 출력
print(" HANGMAN ".center(30, "*"))
lives = 4
print(f"남은 기회: {lives}번, 사용한 기회: {6 - lives}번")

# 1-11 여러 줄 문자열과 이스케이프 \\  → 행맨: HANGMAN_PICS
pic = """
  O
 /|\\
 / \\"""
print(pic)


# ===================================================
# STEP 2. 리스트(list)
#   hangman.py : WORD_BANK의 값, HANGMAN_PICS, make_display()
# ===================================================
title("STEP 2. 리스트")

fruits = ["apple", "banana", "grape"]

# 2-1 인덱싱 → 행맨: HANGMAN_PICS[len(wrong_letters)]
print(fruits[0], fruits[-1], len(fruits))

# 2-2 추가 / 삭제
fruits.append("melon")
fruits.insert(1, "kiwi")
print(fruits)
fruits.remove("banana")
last = fruits.pop()
print(fruits, "꺼낸 값:", last)

# 2-3 정렬 → 행맨: sorted(wrong_letters)
nums = [5, 2, 9, 1]
print(sorted(nums), nums)       # sorted는 원본 유지
nums.sort(reverse=True)
print(nums)                     # sort는 원본 변경

# 2-4 문자열 → 리스트 (한 글자씩)
print(list("tiger"))

# 2-5 for 문으로 "가린 단어" 만들기 (기본형)
answer = "apple"
correct = ["a", "p"]
shown = []
for ch in answer:
    if ch in correct:
        shown.append(ch)
    else:
        shown.append("_")
print(" ".join(shown))          # a p p _ _

# 2-6 같은 일을 리스트 컴프리헨션으로 (행맨에서 쓴 방식)
shown2 = [ch if ch in correct else "_" for ch in answer]
print(" ".join(shown2))

# 2-7 random 과 리스트 → 행맨: random.choice(...)
random.seed(1)                  # 실습 결과를 같게 하려고 고정
print(random.choice(fruits))
deck = [1, 2, 3, 4, 5]
random.shuffle(deck)
print(deck)


# ===================================================
# STEP 3. 집합(set)
#   hangman.py : correct_letters, wrong_letters, issubset()
# ===================================================
title("STEP 3. 집합")

# 3-1 중복 제거 → 단어에 들어있는 '서로 다른 글자'
print(set("banana"))            # {'b','a','n'} (순서 없음)
print(len(set("banana")))       # 3 → 맞혀야 하는 글자 수

# 3-2 추가와 포함 검사
guessed = set()
guessed.add("a")
guessed.add("a")                # 중복은 무시됨
guessed.add("x")
print(guessed, "a" in guessed)

# 3-3 집합 연산
A = {"a", "p", "l"}
B = {"p", "x", "z"}
print("합집합 A|B :", A | B)     # 행맨: correct | wrong (입력했던 모든 글자)
print("교집합 A&B :", A & B)
print("차집합 A-B :", A - B)

# 3-4 부분집합 → 행맨 승리 조건
need = set("apple")             # {'a','p','l','e'}
got = {"a", "p", "l"}
print(need.issubset(got))       # False
got.add("e")
print(need.issubset(got))       # True → 승리!
print("아직 못 맞힌 글자:", need - {"a", "p"})


# ===================================================
# STEP 4. 딕셔너리(dict)
#   hangman.py : WORD_BANK, record(전적)
# ===================================================
title("STEP 4. 딕셔너리")

bank = {
    "동물": ["tiger", "rabbit"],
    "과일": ["apple", "grape"],
}

# 4-1 값 꺼내기
print(bank["동물"])
print(bank.get("채소", "없는 카테고리"))   # 없는 키도 안전하게

# 4-2 keys / values / items
print(list(bank.keys()))
print(list(bank.values()))
for cat, words in bank.items():
    print(f"{cat}: {len(words)}개 → {words}")

# 4-3 추가 / 수정 → 행맨: record["승"] += 1
bank["채소"] = ["carrot", "onion"]
bank["과일"].append("lemon")
print(bank)

record = {"승": 0, "패": 0}
record["승"] += 1
print(" / ".join(f"{k} {v}" for k, v in record.items()))

# 4-4 응용: 글자별 등장 횟수 세기
freq = {}
for ch in "banana":
    freq[ch] = freq.get(ch, 0) + 1
print(freq)                     # {'b': 1, 'a': 3, 'n': 2}

# 4-5 응용: 무작위 카테고리 → 무작위 단어 (행맨 choose_word)
cat = random.choice(list(bank.keys()))
print(cat, random.choice(bank[cat]))


# ===================================================
# STEP 5. 튜플(tuple)
#   hangman.py : choose_word()가 (category, word)를 반환
# ===================================================
title("STEP 5. 튜플")

point = (3, 5)
print(point[0], point[1])
# point[0] = 10  → TypeError! 튜플은 수정 불가


def min_max(numbers):
    return min(numbers), max(numbers)   # 괄호 없이 써도 튜플


result = min_max([4, 8, 1, 9])
print(result, type(result))
low, high = min_max([4, 8, 1, 9])       # 언패킹
print("최소", low, "최대", high)

a, b = 1, 2
a, b = b, a                             # 값 교환도 튜플 언패킹
print(a, b)


# ===================================================
# STEP 6. 제어 구조와 함수
#   hangman.py : get_guess()의 while True + return
# ===================================================
title("STEP 6. 반복문 · 조건문 · 함수")


def check_input(text, used):
    """행맨 get_guess()의 검사 부분만 떼어낸 함수 (input 없이 테스트용)"""
    text = text.strip().lower()
    if len(text) != 1:
        return "한 글자만 입력"
    elif not text.isalpha():
        return "알파벳만 입력"
    elif text in used:
        return "이미 입력한 글자"
    return "OK"


used = {"a", "e"}
for t in ["ab", "3", " A ", "z", ""]:
    print(f"{t!r:6} → {check_input(t, used)}")

# while + break 구조 (입력 대신 리스트로 흉내)
inputs = ["12", "abc", "k"]
i = 0
while True:
    msg = check_input(inputs[i], used)
    print(f"시도 {i + 1}: {inputs[i]!r} → {msg}")
    if msg == "OK":
        break
    i += 1

print("\n모든 예제 실행 완료!")
