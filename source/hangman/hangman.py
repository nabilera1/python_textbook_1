"""
=====================================================
  행맨(Hangman) 게임 - 완성 코드
  파이썬 텍스트 게임 코딩 실습 · 4부 클래식 행맨으로 자료구조 깊이 보기
-----------------------------------------------------
  사용 개념
  ① 문자열(str)   : lower, strip, isalpha, join, count, upper, center, f-string
  ② 리스트(list)  : 인덱싱, append, 리스트 컴프리헨션, sorted
  ③ 집합(set)     : add, in, 중복 제거, issubset
  ④ 딕셔너리(dict): keys, 값 꺼내기, items
  ⑤ 튜플(tuple)   : 함수에서 여러 값 반환
  ⑥ random 모듈, 함수, 반복문(while/for), 조건문
-----------------------------------------------------
  실행 방법 : python hangman.py   (Python 3.8 이상, 표준 라이브러리만 사용)
  수업·연수 목적으로 자유롭게 사용하시면 됩니다.
  김동균(nabilera1@naver.com)
  블로그 : https://blog.naver.com/nabilera1/100020953719
=====================================================
"""

import random

# ---------------------------------------------------
# ④ 딕셔너리 : 카테고리(키) → 단어 리스트(값)
# ---------------------------------------------------
WORD_BANK = {
    "동물": ["tiger", "rabbit", "penguin", "giraffe", "elephant"],
    "과일": ["apple", "banana", "orange", "grape", "watermelon"],
    "컴퓨터": ["python", "variable", "function", "computer", "algorithm"],
}

# ---------------------------------------------------
# ② 리스트 + ① 여러 줄 문자열 : 틀린 횟수에 따른 그림
#    HANGMAN_PICS[0] = 틀린 횟수 0번, HANGMAN_PICS[6] = 게임 오버
# ---------------------------------------------------
HANGMAN_PICS = [
    """
     +---+
     |   |
         |
         |
         |
         |
    =========""",
    """
     +---+
     |   |
     O   |
         |
         |
         |
    =========""",
    """
     +---+
     |   |
     O   |
     |   |
         |
         |
    =========""",
    """
     +---+
     |   |
     O   |
    /|   |
         |
         |
    =========""",
    """
     +---+
     |   |
     O   |
    /|\\  |
         |
         |
    =========""",
    """
     +---+
     |   |
     O   |
    /|\\  |
    /    |
         |
    =========""",
    """
     +---+
     |   |
     O   |
    /|\\  |
    / \\  |
         |
    =========""",
]

MAX_WRONG = len(HANGMAN_PICS) - 1   # 최대 오답 횟수 = 6


def choose_word():
    """카테고리와 단어를 무작위로 골라 튜플로 반환한다. (⑤ 튜플)"""
    category = random.choice(list(WORD_BANK.keys()))   # 딕셔너리 키 → 리스트
    word = random.choice(WORD_BANK[category])          # 키로 값(리스트) 꺼내기
    return category, word                              # (category, word) 튜플


def make_display(word, correct_letters):
    """맞힌 글자는 보여주고 나머지는 '_'로 가린 문자열을 만든다.
    예) word='apple', correct={'a','p'} → 'a p p _ _'
    """
    shown = [ch if ch in correct_letters else "_" for ch in word]  # 리스트 컴프리헨션
    return " ".join(shown)                                          # 문자열 join


def get_guess(already_guessed):
    """올바른 알파벳 한 글자를 입력받을 때까지 반복한다."""
    while True:
        guess = input("알파벳 한 글자를 입력하세요: ").strip().lower()  # 공백 제거 + 소문자

        if len(guess) != 1:
            print("⚠ 한 글자만 입력하세요.")
        elif not guess.isalpha():              # 생각해 보기: "가"를 입력하면? (04-2 참고)
            print("⚠ 알파벳만 입력할 수 있어요.")
        elif guess in already_guessed:              # 집합에서 in 검사 (빠름)
            print(f"⚠ '{guess}'는 이미 입력한 글자예요.")
        else:
            return guess


def show_status(word, correct_letters, wrong_letters):
    """현재 그림, 단어 상태, 틀린 글자를 출력한다."""
    print(HANGMAN_PICS[len(wrong_letters)])          # 틀린 개수 = 리스트 인덱스
    print("\n단어 :", make_display(word, correct_letters))
    print("틀린 글자 :", ", ".join(sorted(wrong_letters)) or "없음")
    print(f"남은 기회 : {MAX_WRONG - len(wrong_letters)}번")


def play_one_game():
    """게임 한 판을 진행하고, 이기면 True / 지면 False를 반환한다."""
    category, word = choose_word()                   # 튜플 언패킹
    correct_letters = set()                          # ③ 맞힌 글자 집합
    wrong_letters = set()                            # ③ 틀린 글자 집합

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

        # 승리 조건: 단어의 모든 글자가 맞힌 글자 집합에 포함됨
        if set(word).issubset(correct_letters):
            show_status(word, correct_letters, wrong_letters)
            print(f"\n🎉 승리! 정답은 '{word.upper()}' 입니다.")
            return True

        # 패배 조건: 오답 횟수가 최대에 도달
        if len(wrong_letters) == MAX_WRONG:
            show_status(word, correct_letters, wrong_letters)
            print(f"\n💀 패배... 정답은 '{word.upper()}' 였습니다.")
            return False


def main():
    record = {"승": 0, "패": 0}                       # ④ 전적 기록 딕셔너리

    while True:
        if play_one_game():
            record["승"] += 1
        else:
            record["패"] += 1

        print("\n[전적] " + " / ".join(f"{k} {v}" for k, v in record.items()))

        again = input("다시 할까요? (y/n): ").strip().lower()
        if not again.startswith("y"):
            print("게임을 종료합니다. 고마워요! 👋")
            break


if __name__ == "__main__":
    main()
