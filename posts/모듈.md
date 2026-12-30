---
title: "모듈"
date: "2026-12-30"
category: "Python"
tag: "language"
---
모듈

- 작은 프로그램 조각
- 모듈들을 연결해 하나의 프로그램을 만든다

협엽시

1개의 파일을 여러명이 다룸 → 문제 발생

각각 파일로 나눠서 작업 후 합침(하나 하나의 모듈이 됨)

많은 개발자들이 이미 만들어 둠 → 공유(오픈소스)

모듈 종류

- 사용자 정의 모듈
- 표준 모듈(코어 모듈) : 파이썬에서 제공하는 모듈
- 서드 파티 모듈 : 파이썬이 아닌 외부 회사나 단체에서 제공하는 모듈
    
    터미널 > pip install 모듈명
    

모듈 사용

import 모듈명(파일명) → 모듈명.함수()

import 모듈명 as 별칭 → 별칭.함수()

from 모듈명 import 함수명 → 함수()

from 모듈명 import * → 함수() (모듈이 제공하는 모든 함수 가능)1_

패키지 : 여러 모듈을 묶어주는 폴더

```python
import sys
print(sys.builtin_module_names) # 파이썬에 내장된 모듈 이름 목록
print()

import math
print(dir(math)) # 모듈이 제공하는 함수 확인

print(help(math.floor))

```

```python
# 날짜 데이터 작업
# 현재 시간 구하기
import time
print(time.localtime())

import datetime
print(datetime.datetime.now())

from datetime import *
print(date.today()) # 날짜만 출력

# 특정 날짜를 지정해서 날짜 객체 만들기
from datetime import date, datetime
my_birth = date(2000, 1, 1)
meeting_time = datetime(2026, 12, 24, 15, 30)
# 날짜 - 날짜 -> 날짜간의 차이를 '일' 단위로 구함
print(meeting_time - datetime.now())

# 날짜를 문자열로 바꾸기 strftime() 포맷
# %Y %m %d %H %M %S
f_date = meeting_time.strftime('%Y년 %m월 %d일 %H시')
print(f_date)

# 문자열을 날짜로 바꾸기 strptime() 파싱
date_str = '2026-08-14 13:20'
date_obj = datetime.strptime(date_str, '%Y-%m-%d %H:%M')
print(date_obj)
```

```python
import fah_converter

today_c = 32
today_f = fah_converter.convert_c_to_f(today_c)

print(f'현재 기온 섭씨 : {today_c}, 화씨 : {today_f}')

import my_package.calc

print(my_package.calc.add(1,2))

from my_package import utils
utils.hello()

from my_package.utils import hello
hello()
```

```python
# pip install numpy (행렬 단위의 연산을 빠르고 편리하게 처리)

import numpy as np

arr1 = np.array([[1,2,4],[4,5,6]])

print(arr1)
print(np.sum(arr1))
print(np.mean(arr1))
print(np.max(arr1))

import fah_converter as f
today_f = f.convert_c_to_f(20)
print(f'현재 기온 섭씨 : {20}, 화씨 : {today_f}')
```

패키지

```python
# 내가 만든 모듈

# 섭씨를 화씨로 변환
def convert_c_to_f(celcius_value):
    return celcius_value * 9.0 / 5 + 32

# 이 파일을 직접 실행했는가?
# 1. 직접 실행 -> __name__ = '__main__'
# 2. 모듈로 다른 파일에서 실행(import) -> __name__ = '실행한 파일명

# 모듈이 잘 만들어졌는지 확인용
if __name__ == '__main__':
    print('모듈', convert_c_to_f(32))
```

```python
def add(a,b):
    return a+b
```

```python
def hello() :
    print('hello package')
    
```