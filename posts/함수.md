---
title: "함수"
date: "2026-12-30"
category: "Python"
tag: "language"
---

함수(function)

- 필요한 값을 입력 받아 기능을 수행하고 결과를 반환한다.
- 입력 → 수행 → 출력
- 입력값이 없을 수도 있고, 결과를 반환하지 않을 수도 있다.
- 한가지 일을 수행하는 코드의 묶음
- 논리적인 단위로 분할 가능
- 자주 수행하는 작업 → 함수로 미리 선언 → 필요할 때만 호출

선언

def 함수명():
      수행할 작업
      return 반환값

def : definition의 약자.  함수를 정의하는 키워드

함수명 : 스네이크 표기법. 짧고 명료한 이름 추천. 줄임말X

이름만 보고도 무슨 기능을 수행하는지 알 수 있게 함

(변수명, …) : 매개변수

필요한 값을 받아서 저장하는 공간

함수 호출시에 값이 전달 → 전달

입력값이 없으면 변수 생략, ()는 반드시 있어야 함

return 반환값 : 수행 결과를 반환. (함수를 호출한 지점으로 값을 보냄)

결과를 반환하지 않는다면 return 생략

return이 없는 함수의 실행 결과 출력시 → None

함수 종료

1. return 문장 수행, 아래 수행문이 더 있어도 실행 안함.
2. 들여쓰기 영역이 끝나면 함수 종료

변수 = 함수명 → 함수 객체를 저장(호출 아님)

*매개변수 (변수:타입 - 기본값)

기본값

*변수 : 값들을 tuple로 묶어서 저장

**변수 : 이름이 붙은 값(이름=값)들을 딕셔너리로 묶어서 저장

*전역변수/지역변수

```python
# 두개의 숫자값을 받아서 더한 결과값을 반환하는 add 함수
def add(a:int,b) :
    return a+b

print(add(7,3)) #매개변수와 값의 개수가 일치해야 함

# 동일한 이름의 함수가 여러개 있다면 -> 마지막에 정의한 함수가 남게됨
def add(n1,n2,n3):
    return n1+n2+n3

print(add(30,20,3))
```

```python
# 매개변수 : 전달 받은 값을 저장

# 키워드 인자 : 함수에 입력되는 매개변수 이름을 지정해서 전달
# 이름과 직책을 받아 인사말을 출력하는 greet 함수 선언
def greet(name, pos):
    print(f'안녕하세요. {name}{pos}님')

greet(pos = '대리', name = '이채영')
greet('김솔데', pos='대리')
# greet(pos='대리', '김솔데') 키워드 인자는 뒤에 명시 해야함

# 기본값 인자(arguments) : 선언시 매개변수에 기본값을 지정
#                         아무런 값을 넘기지 않으면 기본값 사용
# 디폴트 인수는 디폴트가 없는 변수보다 뒤에 있어야 함
def greet2(name,pos='사원'):
    print(f'안녕하세요. {name}{pos}님')

greet2('김스캇')

# 동적으로 변하는 값(현재 시간 등)은 기본값으로 설정X
# 기본값 : 함수가 정의된 시점에 세팅
import datetime
import time

def log(mes, t = datetime.datetime.now()):
    print(f'{mes} : {t}')
# 언제 출력해도 항상 동일한 시간값이 나옴
log('첫번째 로그')
time.sleep(0.1)
log('두번째 로그')

def test(a=10, b=20, c=30):
    print(f'a : {a}, b : {b}, c : {c}')

test()
# test(1,2,a=1) # a변수에 값을 두번 저장함(중복 저장) -> TypeError 발생

# 가변 인자 : 매개변수의 갯수가 정해지지 않고 여러개를 받아서 저장하는 경우
def astrisk_test(a,b,*args): # 제일 마지막에 위치, 한번만 선언 가능
    print(f'{a}{b}{args}')

astrisk_test(1,2,3)
astrisk_test(1,2,3,4,5,6) #튜플 형태로 받음
astrisk_test(1,2)

def astrisk_test2(*args): # 패킹
    x,y,*z = args # 언패킹, 변수 앞에 * -> 남은 데이터들을 리스트 형태로 다시 패킹해서 저장
    print(x,y,z)

astrisk_test2(3,4,5)
astrisk_test2(3,4,5,6,7,7)

# sum(집합데이터) : 합계를 구해줌
def plus(*args):
    return(sum(args))

print(plus(1))
print(plus(1,2,3,4))

# 키워드 가변 인수 : 이름이 있는 입력값을 모아서 딕셔너리로 저장
def two_asterisck_test(**kargs):
    print(kargs)

two_asterisck_test(First=1, Second=2, Third = 3)

def dict_func(**param):
    for k in param.keys():
        print(f'{k} --> {param[k]}명 입니다.')

dict_func(블랙핑크=4, 아이브=6, 에스파=4, NMIXX=6)
```

```python
# return

def f():
    return 1

f()

# return 값이 없다면?
def h():
    print('hi')
print(h()) # h함수를 호출하고 돌아와서 반환값을 출력 -> None

def h2(x):
    if x==10:
        return # 값을 반환하지 않고 함수 종료
    else: 
        print('10 아님')
    print(x)

h2(10)
h2(11)

# return 값이 여러개라면?
def h3():
    return 10,20,30

print(h3(),type(h3()))

a, b, c = h3() #언패킹
print(a,b,c)

a1, *b1 = h3() # 전달 받을 값의 개수를 모를때
print(a1, b1)
```

```python
# 어디서 선언되었고 어디까지 접근 가능한가(유효범위 - scope)
# 전역변수 global : 함수 외부에서 선언, 어디서든 사용 가능
# 지역변수 local : 함수 내부 선언
#                   함수가 호출되어 실행 - 이 시점에 메모리에 올라감
#                   함수 종료 - 메모리 반납(지역 변수 소멸)
#                   함수 내부에서만 변수 사용 가능
#                   매개변수도 지역변수

# 변수 검색 순서
# 1. 함수 내부
# 2. 바깥쪽 함수
# 3. 전역(파일)
# 4. 파이썬 기본 내장 함수/변수

x = 100

def my_func():
    y = 20
    print(f'함수 내부에서 x : {x}')
    print(f'함수 내부에서 y : {y}')

my_func()
print(f'함수 외부에서 x : {x}')
# print(f'함수 외부에서 y : {y}') -> y는 지역변수

# 전역변수와 지역변수가 이름이 같은 경우 -> 지역변수가 우선권을 가짐
def f(x): # 지역변수 & 매개변수
    y=x
    x=5 # 지역변수 x에 5를 저장
    return y*y

x=3 # 전역변수
print(f(x))
print(x)

def f1():
    s = 'I love London'
    print(s)

s = 'I love Paris'
f1()
print(s)

# 함수 안에서도 전역변수만 사용하고 싶다면 global
def f3():
    global s
    s = 'I love Seoul'
    print(s)
f3()
print(s)

# 매개변수에도 항상 주소값 전달
def spam(eggs:list):
    eggs.append(1)
    eggs = [2,3] # 지역변수의 값이 변경되었다고 해서 객체가 바뀌는게 아님

ham = [0]
spam(ham)
print(ham)
```

```python
# 함수도 객체다

def test1():
    print('test1 수행')
    return 'a'

test1()
t = test1 # 함수 자체를 변수에 저장함
t() # t가 가리키고 있는 함수 호출
```

```python
# 조건이 여러개라면 any(), all()함수를 사용하면 편함
# any() - 전달받은 값 중에 하나라도 True가 있으면 True
# all() - 전달받은 값들이 모두 True여야 True 리턴

print(any([True, True, True]))
print(any([True, False, False])) # True
print(any([False, False]))

print(all([True, True, True]))
print(all([True, False, True])) # False
print(all([False, False]))
```

```python
# 중첩 함수 : 함수안에 함수 선언 가능
# 내부 함수는 외부 함수 안에서만 접근 가능

def outer_func():  # 외부 함수
    print("외부 함수 실행")

    def inner_func():  # 내부 함수 (중첩 함수)
        print("내부 함수 실행")

    inner_func()  # 외부 함수 내부에서 호출해야 실행됨

outer_func()

#외부 함수의 실행이 끝난 후에도 
# 내부 함수가 외부 변수의 상태를 기억하는 클로저(Closure)
def make_multiplier(n):
    # 함수 내부에 또 다른 함수를 정의
    def multiply(x): # 함수가 메모리에 올라가는 시점에 외부 변수값을 기억
        return x * n # 외부 함수 작업이 끝나도 multiply는 n의 상태값 기억
    return multiply  # multiply 함수 자체를 반환!

times_2 = make_multiplier(2)  # 2를 곱하는 함수 생성(주소를 기억하고 있으면 사용가능)
times_5 = make_multiplier(5)  # 5를 곱하는 함수 생성

print(times_2(10))  # 출력: 20
print(times_5(10))  # 출력: 50

```

---

람다함수

```python
# 람다 함수 : 익명 함수(함수 이름 없음)
#            변수에 저장

# 변수 = lambda (매개변수)
f1 = lambda x, y : x+y
print(f1(3,4))

print((lambda x : x+1)(2))
```