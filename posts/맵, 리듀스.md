---
title: "맵, 리듀스"
date: "2026-12-30"
category: "Python"
tag: "language"
---

```python
'''
빅데이터를 처리하기 위한 기본 알고리즘
map : 연속 데이터를 저장하는 시퀀스 형에서 모든 요소마다 똑같은 작업을 하는 것
reduce : 
'''

# map 함수
ex = [1,2,3,4,5]
# list(map(함수, 리스트))
# 리스트에서 하나씩 뽑아서 함수에 전달 -> 함수 수행 -> 리턴값을 모아서 -> list로 생성
print(list(map(lambda x : x**2, ex)))

# 입력받은 문자열을 숫자로 변환
input_data = '12,18,21,29,34,38'
numbers = list(map(int, input_data.split(',')))
print(numbers)

# a , b = map(int,input().split())
# print(a + b)

# reduce : 요소를 하나씩 꺼내서 연산(함수) 후 연산의 결과를 누적하여 하나의 값으로 줄여나가는 것
#          이전 연산 결과를 다음 연산 결과로 넘겨서 계속 연산이 이루어짐
from functools import reduce
# result = reduce(함수, 리스트)
# 함수는 반드시 매개변수 2개 - 첫번째 매개변수 - 누적값(첫번째 반복일때는 0번 인덱스 값), 두번째 매개변수 - 이번 차례 요소
ex = [1,2,3,4,5]
add_list = reduce(lambda x,y : x+y, ex)
print(add_list)

# 최소값 구하기
nums1 = [45,12,89,33,67]
min_num = reduce(lambda n,cur : n if n < cur else cur, nums1)
print('min',min_num)
min_num = reduce(min, nums1)
print('min',min_num)

# 문자열 합치기
words = ['python', 'is','awesome']

sentence = reduce(lambda s,cur:f'{s} {cur}', words)
print(sentence)
```