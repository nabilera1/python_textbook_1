> 4부 · 심화 3차시 · 1~3부를 마친 학생, 더 깊이 배우고 싶은 학생, 동아리·방과후 수업용

![심화 행맨 자료구조](https://img.shields.io/badge/%EC%8B%AC%ED%99%94-%ED%96%89%EB%A7%A8%20%EC%9E%90%EB%A3%8C%EA%B5%AC%EC%A1%B0-7B4FB3?style=for-the-badge) ![Python 3.8+](https://img.shields.io/badge/Python-3.8%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)

## 이 부에서 배우는 것

1~3부에서 만든 **영단어 구조대**는 말한 글자를 리스트에 모으고, 배터리 숫자를 하나씩 줄여 가며 게임을 진행했습니다. 4부에서는 같은 규칙의 **클래식 행맨**을 다른 자료구조로 다시 만들어 봅니다.

> **핵심 질문: 같은 게임을 만들 때, 어떤 자료구조를 고르느냐에 따라 코드는 얼마나 달라질까?**

| 기억할 것 | 영단어 구조대 (1~3부) | 클래식 행맨 (4부) |
| --- | --- | --- |
| 단어장 | `WORDS = {"help": "도움", ...}` 영단어 → 뜻 | `WORD_BANK = {"동물": [...], ...}` 카테고리 → 단어 리스트 |
| 말한 글자 | `guessed = []` 리스트 하나 | `correct_letters`, `wrong_letters` **집합 두 개** |
| 남은 기회 | `battery` 숫자를 하나씩 줄임 | `len(wrong_letters)`로 계산 |
| 그림 | `"■" * battery` 문자열 곱하기 | `HANGMAN_PICS[오답 수]` 리스트 인덱스 |
| 승리 판정 | `"_" not in board` | `set(word).issubset(correct_letters)` |
| 단어 고르기 | `pick_word()`가 단어 하나 반환 | `choose_word()`가 **(카테고리, 단어) 튜플** 반환 |

![대구과학고등학교 정보과학 수업에서 행맨 그림을 여러 줄 문자열 리스트로 만드는 코드를 설명하는 모습](https://raw.githubusercontent.com/nabilera1/python_textbook_1/main/assets/photo-class-hangman-2.jpg)

## 4부 구성

| 페이지 | 제목 | 핵심 개념 | 권장 시간 |
| --- | --- | --- | --- |
| 04-1 | 행맨 전체 코드 읽기 | 함수 6개, 게임 흐름, 웹 데모 | 1차시 (25분) |
| 04-2 | 문자열 메서드 | strip, lower, isalpha, count, join, split, f-string | 1차시 (25분) |
| 04-3 | 리스트와 리스트 컴프리헨션 | 인덱싱, append, sorted, 컴프리헨션, random | 2차시 (25분) |
| 04-4 | 집합으로 승패 판정 | set, add, in, 합집합·차집합, issubset | 2차시 (25분) |
| 04-5 | 딕셔너리와 튜플 | keys, items, get, 중첩 구조, 튜플 반환·언패킹 | 3차시 (20분) |
| 04-6 | 실습 노트북으로 조립·확장 | 함수 조립, 확장 과제 5종 | 3차시 (30분) |

## 먼저 해 보기 – 브라우저에서 바로 플레이

설치 없이 브라우저에서 행맨을 해 볼 수 있는 설명 페이지가 있습니다. 글자를 누를 때마다 **파이썬 변수(집합·문자열·딕셔너리)의 값이 실시간으로** 바뀌는 모습을 보여 줍니다. 수업 도입에서 프로젝터로 띄워 함께 플레이해 보세요.

[![HTML 설명 페이지 바로 보기](https://img.shields.io/badge/HTML-%EC%84%A4%EB%AA%85%20%ED%8E%98%EC%9D%B4%EC%A7%80%20%EB%B0%94%EB%A1%9C%20%EB%B3%B4%EA%B8%B0-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://htmlpreview.github.io/?https://github.com/nabilera1/python_textbook_1/blob/main/web/hangman_guide.html)

## 실행 화면 미리 보기

```text
=========== 행맨 게임 ============
힌트 : [과일] 5글자 단어

     +---+
     |   |
     O   |
     |   |
         |
         |
    =========

단어 : a _ _ _ e
틀린 글자 : i, o
남은 기회 : 4번
알파벳 한 글자를 입력하세요: p
⭕ 정답! 'p'가 2개 있어요.
```

## 4부 자료 내려받기

| 자료 | 링크 |
| --- | --- |
| 완성 코드 `hangman.py` | [보기](https://github.com/nabilera1/python_textbook_1/blob/main/source/hangman/hangman.py) · [내려받기(Raw)](https://raw.githubusercontent.com/nabilera1/python_textbook_1/main/source/hangman/hangman.py) |
| 응용 예제 `hangman_concepts.py` | [보기](https://github.com/nabilera1/python_textbook_1/blob/main/source/hangman/hangman_concepts.py) · [내려받기(Raw)](https://raw.githubusercontent.com/nabilera1/python_textbook_1/main/source/hangman/hangman_concepts.py) |
| 학습용 노트북 | [내려받기](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/part4_hangman.ipynb) · [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/student/part4_hangman.ipynb) |
| 자동채점 노트북 | [내려받기](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/student/part4_hangman.ipynb) · [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/autograde/student/part4_hangman.ipynb) |
| 교사용 정답 | [정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/teacher/part4_hangman.ipynb) · [자동채점 정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/teacher/part4_hangman.ipynb) |
| 설명 페이지 (HTML) | [바로 보기](https://htmlpreview.github.io/?https://github.com/nabilera1/python_textbook_1/blob/main/web/hangman_guide.html) · [내려받기](https://github.com/nabilera1/python_textbook_1/raw/main/web/hangman_guide.html) |
| 4부 정답과 해설 | [06-1-09. 4부 정답과 해설](https://github.com/nabilera1/python_textbook_1/blob/main/pages/06-1-09-answer.md) |
