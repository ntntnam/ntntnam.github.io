---
title: "컴프리핸션"
date: "2026-12-30"
category: "Python"
tag: "language"
---

```python
# 컴프리핸션(축약)
# 의도를 한눈에 보이도록 하기 위해 만든 문법
# list를 한줄 코드로 만들자

list1 = [0,1,2,3,4,5,6,7,8,9]
list2 = []
for i in range(10):
    list2.append(i)
print(list2)

# 1. [] 생성
# 2. for문 변수 선언
# 3. in 수행 -> 하나씩 꺼내서 변수에 저장
# 4. 수행문 실행
# 5. 수행문 결과 리스트에 저장
# 6. 3 ~ 5 반복
list3 = [i for i in range(10)]
print(list3)

list4 = [i*2 for i in range(11)]
print(list4)

list5 = [1.23, 4.23, 5.31, 7.12]
list6 = [int(i) for i in list5]
print(list6)
# 여러 작업을 수행하도록 할 때 튜플로 묶어서 저장
list7 = [(x,x**2,print(f'처리중 {x}')) for x in range(1,4)]
print(list7)

# 여러 작업들을 모아둔 함수 선언
# [함수 호출 for i in 시퀀스]
def process_num(x):
    print('x처리중', x)
    step = x**2
    return x, step

list8 = [process_num(i) for i in range(1,4)]
print(list8)

# 딕셔너리
# 1~5까지의 숫자를 key로, 그 제곱값을 value로 가지는 딕셔너리 생성
dic1 = { i:i**2 for i in range(1,5)}
print(dic1)

dic2 = {'a':1, 'b':2, 'c':3}
dic3 = {v:k for k,v in dic2.items()}
print(dic3)
dic4 = {v for k, v in dic2.items()}
print(dic4)
```

```python
# comprehension - 필터링(if)
# 변수 = [조건식이 True일때만 수행문 for 변수 in 시퀀스 if 조건식]
even_list = [i for i in range(10) if i % 2 == 0]
print(even_list)

# 변수 = [True일때 수행 if 조건식 else False일때 수행 for 변수 in 시퀀스]
# 0~9 사이의 값중에서 짝수는 값을 저장, 홀수는 'x' 저장
a = [i if i%2==0 else 'x' for i in range(10)]
print(a)

# comprehension - 다중 for문
word1 = 'Hello'
word2 = 'World'
results = [i+j for i in word1 for j in word2]
print(results)

# [True일때 수행문 for for if]
results2 = [i+j for i in word1 for j in word2 if j in 'rd']
print(results2)

# [True일때 수행문 if 조건식 else False일때 수행문 for for]
results3 = [i+j if j in 'rd' else 'XXX' for i in word1 for j in word2]
print(results3)

# 이차원 리스트를 일차원 리스트로 변환(평탄화)
m = [[1,2], [3,4], [5,6]]
p = [n for row in m for n in row]
print(p)

# 정수 리스트가 주어질 때, 짝수만 골라 제곱한 리스트
nums = [1, 2, 3, 4, 5, 6]
even_nums = [i**2 for i in nums if i%2==0]
print(even_nums)

# 문자열 리스트에서 문자열의 길이가 3이상인 문자열만 골라 저장한 리스트
words = ['hi','hello','a','안녕하세요']
lwords = [i for i in words if(len(i)>=3)]
print(lwords)

# 정수 리스트에서 홀수는 그대로, 짝수는 'even'으로 변환된 리스트
nums = [1,2,3,4,5]
cnums = [i if i%2!=0 else 'even' for i in nums]
print(cnums)

#딕셔너리에서 값이 80이상인 학생의 이름만 리스트로 추출
scores = {'kim': 75, 'lee': 82, 'park': 90, 'choi': 68}
st = [i for i in scores if scores[i]>=80]
print(st)
```

```python
# 이차원 리스트 컴프리헨션
words = ['python', 'database', 'AI', 'OS', 'web']
a = [[w, len(w)] for w in words]
print(a)
```