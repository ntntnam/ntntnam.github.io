---
title: "예외처리"
date: "2026-12-30"
category: "Python"
tag: "language"
---

예외처리

예외 : 원하지 않던 상황이 발생
예외가 발생하면 → 프로그램 강제 종료
예상할 수 있는 예외 → 강제 종료 하지 말고 예외 처리해서 정상 종료를 시키자
예외 상황 발생 → 예외 객체 생성 → 메모리에 예외 객체가 생성되는 순간 : 종료
모든 예외 객체에는 타입, 예외 메세지를 가지고 있음

try:

예외가 발생할 수 있는 코드

except (예외 타입):

예외 발생시에 실행할 코드

finally:

무조건 수행할 문장

강제 예외 발생

raise

assert

함수 실행 중에 예외 발생 → 함수 중단 → 호출한 지점으로 예외 객체 전달 : 호출하는 지점에서 try - except로 예외처리 해줘야 

```python
# 예외 처리

import os
try:
    os.remove('c:/temp/test.exe') # 파일을 삭제
except:
    print('없는 파일입니다.')

print('프로그램 종료')

# ValueError 
# ZeroDivisionError
try:
    str_num = input('숫자 입력 : ')
    print(100/int(str_num))
except ValueError:
    print('숫자가 아닌 다른 값을 입력했습니다.')
except ZeroDivisionError:
    print('0으로 나눌 수 없습니다.')
print('프로그램2 종료')

my_str = '파이썬은 재밌다. 매일매일 파이썬 공부 하고 싶다. 파이썬 최고'
str_pos_list = []
position = 0

while True:
    try:
        position = my_str.index('파이썬', position)
        str_pos_list.append(position)
        position += 1
    except:
        break

print('파이썬 글자 위치 --> ', str_pos_list)
print('프로그램3 종료')
```

```python
# try except else finally

for i in range(10):
    try:
        result = 10 / i
    except ZeroDivisionError:
        print('Not division by 0')
    else: # try영역에서 예외가 발생하지 않았으면 실행하는 문장
        print(result)

print()

try:
    for i in range(10):
        result = 10/ i
        print(result)
except:
    print("Not division by 0")
else:
    print(result)
```

```python
# 강제 예외 발생 - 이미 정해진 상황 말고 내가 원하는 시점에 예외를 강제로 발생

# raise 예외 타입(예외 정보)
# while True:
#     value = input('변환할 정수값 입력 : ')
#     for i in value:
#         if i not in '1234567890':
#             raise ValueError('숫자가 아닌 값이 포함되어있습니다. 다시 확인하세요.')
#     print(int(value))

# assert 예외 조건 : 조건에 만족하지 않는 경우 예외(AssertionError) 발생
# assert False -> 예외 발생
def get_binary_num(decimal_num):
    # isinstance(값, 타입) : 값이 지정된 타입인지 검사. 맞으면 True
    assert isinstance(decimal_num, int)
    return bin(decimal_num) # bin(int) : 이진수 리턴
# 함수에서 예외 발생시 -> 남은 문장 포기 -> 예외 객체 들고 호출한 지점으로 돌아옴

print(get_binary_num(10))
try:
    print(get_binary_num('10'))
except AssertionError as e:
    print('에러 발생 : ', e)

# 양수 제곱 함수
def square_positive(n:int) -> int:
    # 1. 숫자가 아닌 값 전달
    if not isinstance(n, int):
        raise TypeError('정수만 입력 가능합니다.')
    # 2. 0
    assert n != 0, '0은 허용하지 않습니다.'
    # 3. 음수
    if n < 0:
        raise ValueError('양수만 입력 가능합니다.')

    return n**2

try:
    print(square_positive(5))
    print(square_positive(-2))
    print(square_positive(0))
except :
    pass
print('프로그램 종료')
```