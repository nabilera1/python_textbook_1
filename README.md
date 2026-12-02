# 파이썬 텍스트 게임 코딩 실습

![Python 3.10+](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white) ![수업 8차시](https://img.shields.io/badge/%EC%88%98%EC%97%85-8%EC%B0%A8%EC%8B%9C-2F6F4F?style=for-the-badge) ![심화 행맨 자료구조](https://img.shields.io/badge/%EC%8B%AC%ED%99%94-%ED%96%89%EB%A7%A8%20%EC%9E%90%EB%A3%8C%EA%B5%AC%EC%A1%B0-7B4FB3?style=for-the-badge) ![교사 연수 3시간 실습](https://img.shields.io/badge/%EA%B5%90%EC%82%AC%20%EC%97%B0%EC%88%98-3%EC%8B%9C%EA%B0%84%20%EC%8B%A4%EC%8A%B5-B7791F?style=for-the-badge)

> **글자만으로 만드는 게임, 그 안에 프로그래밍의 핵심이 모두 들어 있습니다.**
> 고등학교 「정보」 '알고리즘과 프로그래밍' 단원(중학교 「정보」 프로그래밍 단원에도 활용 가능)을 위한 수업·연수 자료입니다.

![대구과학고등학교 정보과학 수업에서 파이썬으로 행맨 게임을 함께 만드는 모습](https://raw.githubusercontent.com/nabilera1/python_textbook_1/main/assets/photo-class-hangman-1.jpg)

'행맨(Hangman)'처럼 화면에 글자만 나오는 **텍스트 게임**은 그래픽 없이도 입력, 조건, 반복, 자료구조, 함수를 모두 다룰 수 있어 프로그래밍 첫 프로젝트로 알맞습니다. 이 책은 두 가지 게임을 만듭니다.

| 게임 | 부 | 배우는 것 |
| --- | --- | --- |
| 🚁 **영단어 구조대** — 영단어 암호를 맞혀 길 잃은 친구를 구조하는 행맨 변형 게임 | 1~3부 (8차시) | 6단계 문제 해결 수업 모형, 리스트·문자열·딕셔너리·함수·while·2차원 리스트·테스트 |
| 🎮 **클래식 행맨** — 같은 규칙을 다른 자료구조로 만든 게임 | 4부 (심화) | 문자열 메서드, 리스트 컴프리헨션, **집합(set)**, 딕셔너리, 튜플 |
| 👩‍🏫 **교사 연수** — 두 게임으로 수업을 설계하고 평가하기 | 5부 (3시간) | 수업 시연, 자동 테스트, 루브릭 공동 채점, AI와 함께 확장하기 |

## 8차시 수업 한눈에 보기

| 차시 | 단계 | 제목 | 핵심 개념 |
| --- | --- | --- | --- |
| 1 | 문제 발견 | 영단어 구조대 플레이하고 규칙 찾기 | 알고리즘, 입력, 자료(상태), 처리, 출력, 종료 조건 |
| 2 | 문제 구조화 | 규칙을 자료로 정리하기 – 단어장·암호·배터리 | 리스트, 인덱스, append, random.choice, 문자열, 추적표 |
| 3 | 컴퓨팅 설계 | 문자열·리스트·딕셔너리로 암호판 만들기 | for 문, join, 딕셔너리(키·값) |
| 4 | 컴퓨팅 설계 | 함수로 나누기 – 함수 없는 코드와 함수 코드 비교 | 함수, 매개변수, return, 문제 분해 |
| 5 | 구현 | while 문으로 영단어 구조대 게임 완성하기 | while, 종료 조건, 값 두 개 돌려주기 |
| 6 | 구현 | 출동 기록표 – 2차원 리스트와 중첩 for 문 | 2차원 리스트, 중첩 for 문 |
| 7 | 테스트 및 개선 | 이상한 입력 넣어 보고 고치기 | 테스트 케이스, strip, lower, 입력 검사 |
| 8 | 공유·확장 | 나만의 영단어 구조대 발표와 형성평가 | 프로젝트, 동료 피드백, 형성평가 |

## 교사 연수 자료 바로 내려받기

[![PPTX 연수 슬라이드 3시간](https://img.shields.io/badge/PPTX-%EC%97%B0%EC%88%98%20%EC%8A%AC%EB%9D%BC%EC%9D%B4%EB%93%9C%203%EC%8B%9C%EA%B0%84-D24726?style=for-the-badge&logo=microsoftpowerpoint&logoColor=white)](https://github.com/nabilera1/python_textbook_1/raw/main/training/teacher_training.pptx)
[![PPTX 연수 슬라이드 2시간](https://img.shields.io/badge/PPTX-%EC%97%B0%EC%88%98%20%EC%8A%AC%EB%9D%BC%EC%9D%B4%EB%93%9C%202%EC%8B%9C%EA%B0%84-D24726?style=for-the-badge&logo=microsoftpowerpoint&logoColor=white)](https://github.com/nabilera1/python_textbook_1/raw/main/training/teacher_training_2h.pptx)
[![Jupyter 연수 실습 노트북 내려받기](https://img.shields.io/badge/Jupyter-%EC%97%B0%EC%88%98%20%EC%8B%A4%EC%8A%B5%20%EB%85%B8%ED%8A%B8%EB%B6%81%20%EB%82%B4%EB%A0%A4%EB%B0%9B%EA%B8%B0-F37626?style=for-the-badge&logo=jupyter&logoColor=white)](https://github.com/nabilera1/python_textbook_1/raw/main/training/teacher_training_lab.ipynb)
[![ZIP 연수 자료 한 번에](https://img.shields.io/badge/ZIP-%EC%97%B0%EC%88%98%20%EC%9E%90%EB%A3%8C%20%ED%95%9C%20%EB%B2%88%EC%97%90-24292F?style=for-the-badge&logo=github&logoColor=white)](https://github.com/nabilera1/python_textbook_1/raw/main/training/teacher_training_pack.zip)

## 실습 노트북

모든 실습 코드는 주피터 노트북으로 제공합니다. 차시마다 **학습용 · 교사용 · 자동채점(학습용/교사용)** 4가지 버전이 있고, 단원 평가용 노트북(10문항 100점, 숨은 테스트, 제출물 일괄 채점)이 따로 있습니다. → [00-4. 실습 노트북 사용법](https://github.com/nabilera1/python_textbook_1/blob/main/pages/00-4-notebooks.md)

## 저장소 구성

| 폴더 | 내용 |
| --- | --- |
| `pages/` | 위키독스 페이지 (차시별 학습 자료, 4부 심화, 5부 연수, 부록) |
| `source/` | 영단어 구조대 소스코드 (단계별, 주석 포함), `examples/` 학생 산출물 예시, `solutions/` 코딩 테스트 정답 |
| `source/hangman/` | 클래식 행맨 완성 코드와 자료구조 응용 예제 |
| `notebooks/` | 차시별 실습 노트북 (1~8차시 + 4부) – `student/` 학습용, `teacher/` 교사용 정답, `autograde/` 자동채점 버전, `assessment/` 평가용 |
| `web/` | 브라우저에서 바로 해 보는 행맨 설명 페이지 (HTML) |
| `training/` | 교사 연수 슬라이드(3시간·2시간 PPTX), 연수 실습 노트북, 연수 자료 묶음(ZIP) |
| `slides/` | 차시별 학습용 PPT |
| `worksheets/` | 학생 활동지 (md, 인쇄용 PDF), 예시 답안 |
| `teacher/` | 교수·학습 과정안, 교육청 수업 모형 문서(HWPX) |
| `assets/` | 그림과 수업 사진 |

- 위키독스와 연동되는 깃허브 책입니다. 목차는 `TOC.md`에 있습니다.
- 전체 자료 내려받기: [ZIP](https://github.com/nabilera1/python_textbook_1/archive/refs/heads/main.zip)

## 저자와 저작권

> **수업·연수 목적으로 자유롭게 사용하시면 됩니다.**  
> 김동균(nabilera1@naver.com)  
> 블로그 : https://blog.naver.com/nabilera1/100020953719
