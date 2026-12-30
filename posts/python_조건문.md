---
title: "조건문"
date: "2026-12-30"
category: "Python"
tag: "language"
---

```python
# 조건(True/False)에 따라 코드를 수행하는 조건문(Conditional Statement)
# if 조건식 :
#   조건식의 결과가 True일 때 수행할 문장
#   *코드블록의 범위를 결정 -> 들여쓰기

if True:
    print('수행1')
    print('수행2')

print('if 종료')

if 10: #bool타입으로 자동 변환
    print('수행1')
print('if 종료')

# if문에 조건식만 작성하고 코드를 생략할때 : pass 사용
x = 10
if x < 0:
    print('음수입니다.')
elif x == 0:
    pass
else :
    print('양수입니다.')

z = 10
if x > 5: print('5보다 크다')
else : print('5보다 작다')

# 한 줄에 여러개의 실행문 (;으로 구분) -> 비추천
if 10 > 5: a = 1; print(a)

```

```python
# 임의의 정수를 변수 num에 저장하고 4의 배수인지 체크
# 4의 배수라면 '4의 배수입니다.'출력
# 4의 배수가 아니라면 '4의 배수가 아닙니다.' 출력

num = int(input('정수 입력 : '))
if (num % 4 == 0) :
    print('4의 배수입니다.')
else :
    print('4의 배수가 아닙니다.')
```

```python
# if 축약식(한줄로 표현)
# 변수 = 참일때 값 if 조건식 else 거짓일때 값 
# 조건식 수행 True : if 앞의 값이 변수에 저장
# 조건식 수행 False : else 뒤의 값이 변수에 저장
x = 11
y = x if x==10 else 1000
print(y)
```

```python
'''
다중 조건 : 상위 조건이 True가 나오면 해당 영역 수행 후 if문 종료

성적이 90점 이상이라면 A
성정이 80점 이상이라면 B
아니라면 C
'''

grade = '' 
score = int(input("점수를 입력하세요 : "))

if (score >= 90) :
    grade = 'A'
elif (score >= 80) :
    grade = 'B'
else :
    grade = 'C'

print('성적 : ',grade)

'''
두 사람이 주사위를 던져 더 큰 수가 나오면 이기는 게임
A가 이기거나 B가 이기거나 비기는 결과가 나오도록 프로그램 작성
1 ~ 6 사이의 값 하나 -> 주사위
'''
import random #랜덤값을 발생시키는 모듈

a_num= random.randrange(1,7) 
b_num = random.randrange(1,7)
print(a_num, b_num)

if (a_num > b_num) :
    print('A 승리')
elif (a_num < b_num) :
    print('B 승리')
else :
    print('무승부')
```

```python
#중첩 if

grade = '' 
score = int(input("점수를 입력하세요 : "))

if (score > 0 and score <= 100):
    if (score >= 90) :
        grade = 'A'
    elif (score >= 80) :
        grade = 'B'
    else :
        grade = 'C'
else :
    grade = '잘못된 성적입니다'

print('성적 : ',grade)
```