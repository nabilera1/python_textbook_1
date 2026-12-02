> 모든 실습 코드를 주피터 노트북(.ipynb)으로 제공합니다. 차시별로 **학습용 · 교사용 · 자동채점(학습용/교사용)** 네 가지 버전이 있고, 단원을 마무리하는 **평가용 노트북**이 따로 있습니다.

![노트북 차시별 9개 × 4버전](https://img.shields.io/badge/%EB%85%B8%ED%8A%B8%EB%B6%81-%EC%B0%A8%EC%8B%9C%EB%B3%84%209%EA%B0%9C%20%C3%97%204%EB%B2%84%EC%A0%84-F37626?style=for-the-badge&logo=jupyter&logoColor=white) ![평가용 10문항 100점](https://img.shields.io/badge/%ED%8F%89%EA%B0%80%EC%9A%A9-10%EB%AC%B8%ED%95%AD%20100%EC%A0%90-E11D48?style=for-the-badge) ![채점 자동](https://img.shields.io/badge/%EC%B1%84%EC%A0%90-%EC%9E%90%EB%8F%99-2F6F4F?style=for-the-badge)

## 네 가지 버전

| 버전 | 폴더 | 대상 | 이렇게 써요 |
| --- | --- | --- | --- |
| 📓 **학습용** | `notebooks/student/` | 학생 | `...`를 채우고 실행해 `# 기대 결과`와 비교 |
| 🔑 **교사용** | `notebooks/teacher/` | 교사 | 모든 정답이 채워진 해설용 |
| 🤖 **자동채점 · 학습용** | `notebooks/autograde/student/` | 학생 | 실습마다 **🤖 채점** 칸 → ✅/❌, 점수, 틀린 이유 → 맨 아래 **점수표** |
| 🔑 **자동채점 · 교사용** | `notebooks/autograde/teacher/` | 교사 | 정답 + 채점 칸. [모두 실행] → **100점**이 나오면 채점 기준 정상 |

> 💡 학습용과 자동채점 학습용은 실습 문제가 똑같습니다. 처음 배우는 시간에는 학습용, 복습·과제에는 자동채점 버전을 추천합니다.

## 차시별 노트북

모든 노트북은 차시당 **100점** 만점입니다. 실습은 `input()` 없이 함수를 만드는 형태라서 자동으로 채점할 수 있습니다.

| 차시 | 실습 내용 | 실습 수 | 학생용 | 교사용 |
| --- | --- | --- | --- | --- |
| 1차시 | 알고리즘 순서, len, in, for로 세기 | 6 | [학습용](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/lesson01_play_rules.ipynb) · [🤖 자동채점](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/student/lesson01_play_rules.ipynb) · [Colab](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/autograde/student/lesson01_play_rules.ipynb) | [정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/teacher/lesson01_play_rules.ipynb) · [자동채점 정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/teacher/lesson01_play_rules.ipynb) |
| 2차시 | 리스트, append, random, 배터리 그림 | 6 | [학습용](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/lesson02_data_structure.ipynb) · [🤖 자동채점](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/student/lesson02_data_structure.ipynb) · [Colab](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/autograde/student/lesson02_data_structure.ipynb) | [정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/teacher/lesson02_data_structure.ipynb) · [자동채점 정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/teacher/lesson02_data_structure.ipynb) |
| 3차시 | 암호판, join, 딕셔너리 | 6 | [학습용](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/lesson03_string_list_dict.ipynb) · [🤖 자동채점](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/student/lesson03_string_list_dict.ipynb) · [Colab](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/autograde/student/lesson03_string_list_dict.ipynb) | [정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/teacher/lesson03_string_list_dict.ipynb) · [자동채점 정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/teacher/lesson03_string_list_dict.ipynb) |
| 4차시 | 함수, return, 함수 조립 | 6 | [학습용](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/lesson04_function_compare.ipynb) · [🤖 자동채점](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/student/lesson04_function_compare.ipynb) · [Colab](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/autograde/student/lesson04_function_compare.ipynb) | [정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/teacher/lesson04_function_compare.ipynb) · [자동채점 정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/teacher/lesson04_function_compare.ipynb) |
| 5차시 | while, 종료 조건, 값 두 개 반환 | 4 | [학습용](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/lesson05_while_play.ipynb) · [🤖 자동채점](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/student/lesson05_while_play.ipynb) · [Colab](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/autograde/student/lesson05_while_play.ipynb) | [정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/teacher/lesson05_while_play.ipynb) · [자동채점 정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/teacher/lesson05_while_play.ipynb) |
| 6차시 | 2차원 리스트, 분석 | 6 | [학습용](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/lesson06_records_2d_list.ipynb) · [🤖 자동채점](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/student/lesson06_records_2d_list.ipynb) · [Colab](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/autograde/student/lesson06_records_2d_list.ipynb) | [정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/teacher/lesson06_records_2d_list.ipynb) · [자동채점 정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/teacher/lesson06_records_2d_list.ipynb) |
| 7차시 | 입력 검사, 테스트 케이스, 버그 수정 | 5 | [학습용](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/lesson07_test_input.ipynb) · [🤖 자동채점](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/student/lesson07_test_input.ipynb) · [Colab](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/autograde/student/lesson07_test_input.ipynb) | [정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/teacher/lesson07_test_input.ipynb) · [자동채점 정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/teacher/lesson07_test_input.ipynb) |
| 8차시 | 형성평가 함수, 글자 빈도, 나만의 단어장 | 5 | [학습용](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/lesson08_share_assessment.ipynb) · [🤖 자동채점](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/student/lesson08_share_assessment.ipynb) · [Colab](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/autograde/student/lesson08_share_assessment.ipynb) | [정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/teacher/lesson08_share_assessment.ipynb) · [자동채점 정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/teacher/lesson08_share_assessment.ipynb) |
| 4부 | 문자열 메서드, 컴프리헨션, 집합, 튜플 + ▶️ 플레이 | 7 | [학습용](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/student/part4_hangman.ipynb) · [🤖 자동채점](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/student/part4_hangman.ipynb) · [Colab](https://colab.research.google.com/github/nabilera1/python_textbook_1/blob/main/notebooks/autograde/student/part4_hangman.ipynb) | [정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/teacher/part4_hangman.ipynb) · [자동채점 정답](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/autograde/teacher/part4_hangman.ipynb) |

## 자동채점 노트북 사용법 (학생)

1. 맨 위 **자동채점 도구** 칸을 먼저 실행합니다. (`자동채점 도구 준비 완료 ✅`)
2. 실습 칸의 `...`를 채우고 **Shift + Enter**로 실행합니다.
3. 바로 아래 **🤖 채점** 칸을 실행합니다.

   ```text
   ✅ [3-1 암호판 만들기] 20/20점
   ❌ [3-2 단어장에 단어 추가하고 뜻 찾기] 0/15점
      → WORDS['thanks'] 기대 '고마움' / 결과 None
   ```

4. ❌가 나오면 화살표(→) 뒤의 이유를 읽고 고친 뒤, **실습 칸 → 채점 칸** 순서로 다시 실행합니다.
5. 맨 아래 **점수표** 칸을 실행하면 실습별 막대와 총점이 나옵니다.

> ⚠️ 칸이 끝나지 않으면(무한 반복) 위쪽 ■ **정지** 버튼을 누르세요. `while` 조건에 쓰인 변수를 반복 안에서 바꾸었는지 확인합니다.

## 평가용 노트북 (형성평가 · 수행평가)

| 파일 | 대상 | 내용 |
| --- | --- | --- |
| [assessment_student.ipynb](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/assessment/assessment_student.ipynb) | 학생 | 10문항 × 10점, 함수 작성형, **숨은 테스트**로 채점, 50분 |
| [assessment_teacher.ipynb](https://github.com/nabilera1/python_textbook_1/raw/main/notebooks/assessment/assessment_teacher.ipynb) | 교사 | 정답 + **제출물 일괄 채점** + 문항별 평가 요소 |

| 문항 | 단원·차시 | 평가 요소 |
| --- | --- | --- |
| Q1 | 1차시 | 문자열 길이·인덱싱, 튜플 반환 |
| Q2 | 2차시 | 리스트 append, in 검사 |
| Q3 | 3차시 | for 문, 리스트 → join |
| Q4 | 3차시 | 딕셔너리 키 검사와 값 |
| Q5 | 4차시 | 함수, 반복 중 return |
| Q6 | 5차시 | while 반복, 종료 조건 3가지 |
| Q7 | 6차시 | 2차원 리스트, 빈 리스트 경계 처리 |
| Q8 | 7차시 | 입력 검사, 정상·경계·예외 |
| Q9 | 4부 | 집합 차집합, 정렬 |
| Q10 | 8차시·4부 | 딕셔너리 빈도, 동점 처리 |

### 평가 진행 순서

1. **학생**: 채점 도구 칸 실행 → 학번·이름 입력 → 문항별 답안 작성과 🤖 채점 → **최종 점수** 칸 실행
   - 화면에 총점·**확인 코드**와 CSV 한 줄이 나오고, `평가결과_학번_이름.json` 파일이 저장됩니다.
2. **학생**: 노트북 파일(.ipynb)을 제출합니다. (Colab: [파일] → [다운로드] → [.ipynb 다운로드])
3. **교사**: 교사용 노트북 옆에 `submissions` 폴더를 만들어 제출 파일을 모두 넣고, **제출물 일괄 채점** 칸을 실행합니다.
   - 학생 노트북의 **답안 칸만** 꺼내 숨은 테스트로 다시 채점하므로, 학생이 점수 칸을 고쳐도 영향이 없습니다.
   - 무한 반복 답안은 10초 뒤 0점 처리, 결과는 `평가결과_일괄.csv`(엑셀에서 바로 열림)로 저장됩니다.

```text
   10101 김빈칸      0   0   0   0   0   0   0   0   0   0  총점   0
   10102 이부분     10  10  10  10  10   0   0   0   0   0  총점  50
   10103 박만점     10  10  10  10  10  10  10  10  10  10  총점 100
💾 평가결과_일괄.csv 저장 (3명) – 엑셀에서 바로 열 수 있습니다.
```

> 🔒 숨은 테스트는 노트북 안에 압축·인코딩되어 있어 바로 보이지는 않지만, 완전한 보안은 아닙니다. 점수를 성적에 반영할 때는 반드시 교사용 **일괄 채점** 결과를 기준으로 하세요.

## 교사를 위한 팁

| 상황 | 방법 |
| --- | --- |
| 채점 기준이 맞는지 확인 | `autograde/teacher/` 노트북을 [모두 실행] → 100점 확인 |
| 문제·배점을 바꾸고 싶을 때 | 노트북의 실습 칸과 🤖 채점 칸을 함께 고치면 됩니다 (`expect(결과, 기대값, "설명")` 한 줄이 테스트 하나) |
| 실습실에서 Colab이 막힘 | 노트북 파일을 VS Code + Python 확장으로 열기 ([00-2. 개발 환경 준비하기](https://github.com/nabilera1/python_textbook_1/blob/main/pages/00-2-setup.md)) |
| [모두 실행]이 중간에 멈춤 | 학습용 노트북은 빈칸 때문에 오류가 나는 것이 정상입니다. 칸을 하나씩 실행하도록 안내하세요 |

## 저작권 안내

> **수업·연수 목적으로 자유롭게 사용하시면 됩니다.**  
> 김동균(nabilera1@naver.com)  
> 블로그 : https://blog.naver.com/nabilera1/100020953719
