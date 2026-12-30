---
title: "클래스"
date: "2026-12-30"
category: "Python"
tag: "language"
---

객체란?

- 현실 → 가상세계(메모리)에 구현

객체(Object) : 실생활에 존재하는 것(물건 또는 개념)

속성(attribute) : 객체가 가져야 하는 값(변수로 표현)

행동(action) : 객체가 해야하는 기능(함수)

변수와 그 변수에 관련된 함수를 모아서 가지고 있음

객체를 생성하는 방법 - 클래스 : 객체를 생성하기 위한 코드, 객체가 가져야할 정보를 담고 있음

instance : 클래스를 사용해 실제로 만들어진 객체를 인스턴스라고 부른다.

class 이름 :

def __init__(self, 매개변수 … ):

self.변수 = 매개변수1

self.변수 = 값

#함수 선언 - class안에 선언된 함수의 첫번째 매개변수는 무조건 self

def 이름(self, 매개변수):

#작업 명시

# 인스턴스 내부의 멤버에 접근 → self.이름

변수 = 클래스명(값)

1. 메모리 할당 (주소값 받음)
2. 해당 클래스의 __init__ 실행. 값이 __init__의 매개변수에 전달. self에는 인스턴스의 주소값 저장
3. 인스턴스 내부에 변수 생성
4. 나머지 함수들이 인스턴스에 생성
5. 변수에 인스턴스 주소값 저장

사용 → 변수.변수명 or 변수.함수 호출

객체 지향의 핵심 요소

- 상속
    - 부모 클래스에 정의된 속성과 메서드를 물려받음
    - 코드로 명시하지 않아도 현재 객체에 있기 때문에 사용 가능
    - 여러 클래스의 공통 속성을 모아서 하나의 클래스로 작성하고 자식 클래스에서 물려받는다.
    - super class
    - sub class
- 다형성
    - 같은 이름의 메서드가 서로 다른 기능을 할 수 있도록 하는 것
    - 하나의 부모로부터 물려받은 메서드를 현재 클래스에 맞게 수정(오버라이딩)해서 사용
- 캡슐화(가시성)
    - 외부에서 객체의 정보(변수) 접근을 직접 하지 못하게 막는 것
    - 건드리면 안되는 값, 외부에서 사용하지 않는 값을 감추는 용도
    - self.변수명 → 공개 데이터
    - self._변수명 → 보호할 데이터(약속)
    - self.__변수명 → 비공개 데이터

```python
'''
클래스 선언
class 클래스명:
    변수 선언
    함수선언

클래스 인스턴스(메모리에 실제로 존재) -> 사용 가능
변수 = 클래스명() 
'''

# 축구 선수 - 이름, 백넘버, 나이 | 백넘버 변경하기
class SoccerPlayer:
    # 속성 선언 - init(초기화) : 인스턴스 생성시 1번 수행
    # self : 현재 인스턴스
    def __init__(self, name, back_num):
        self.name = name # 현재 인스턴스에 name변수 추가, 매개변수로 전달받은 값 저장
        self.back_n = back_num
        self.age = 20
    
    # 함수 선언 - 첫번째 매개변수는 반드시 self
    def change_back_number(self, new_number):
        print(f'백넘버 {self.back_n}를 {new_number}로 변경합니다.')
        self.back_n = new_number

    # __str__(self): 인스턴스의 정보(상태값) -> 하나의 문자열로 만들어서 반환
    #                주소.함수명() -> 원래 함수를 호출
    #print(주소를 저장하고 있는 변수) -> 자동으로 str함수 호출 -> 문자열 반환
    def __str__(self):
        return f'{self.name}선수의 등 번호는 {self.back_n}이고 나이는 {self.age}'

    def print1(self):
        print('인스턴스의 속성 사용x -> self 생략x')

#인스턴스 생성
kim = SoccerPlayer('kim',14) # __init__ 함수가 자동으로 동작
print('이름 : ', kim.name, '백넘버 : ', kim.back_n, '나이 : ', kim.age)
kim.change_back_number(30)
print('이름 : ', kim.name, '백넘버 : ', kim.back_n, '나이 : ', kim.age)

park = SoccerPlayer('park',2)
print('이름 : ', park.name, '백넘버 : ', park.back_n, '나이 : ', park.age)
park.age = 100

print(kim)
print(park)
park.print1() # -> 인스턴스 내부 함수 호출시 무조건 self값 전달
# 상태값만 다른 똑같은 데이터가 여러개 있어야 하는 경우
# -> class 선언, 인스턴스들을 각각 생성
```

```python
# 빨간색 자동차 1개, 검정색 자동차 1개 생성
class Car:
    def __init__(self, color): # 필수 값들을 입력받아 바로 초기화
        self.color = color
        self.speed = 0
    #기능
    def accel(self, value):
        self.speed += value
    def break_car(self, value):
        self.speed -= value
    def stop(self):
        self.speed = 0
    def __str__(self):
        return f'색상은 {self.color}이고 현재 속도는 {self.speed}입니다.'

# 빨강색 차 하나 만들고
# 속도를 30으로 올려주고
# 정보 출력
# 멈추기
# 정보 출력
red_car = Car('red')
red_car.accel(30)
print(red_car)
red_car.break_car(30)
print(red_car)
red_car.model = 'gv80'
print(red_car.model)

# 권장하지는 않으나.. 가능한 코드
class Car2:
    #변수 선언
    # __init__() 명시 안함 -> 아무 일도 안하는 __init__()이 만들어짐
    # def __init__(self):
    #       pass
    color = 'white'
    speed = 0
    # 기능
    def accel(self, value):
        self.speed += value

    def __str__(self):
        return f'색상은 {self.color}이고 현재 속도는 {self.speed}입니다.'

black_car = Car2() # __init__ 함수가 무조건 수행
black_car.color = 'black'
print(black_car)
```

```python
# class명 : BankAccount(은행 계좌)
#  소유주(owner)와 잔액(balance)를 가지고 있다.
# 입금(deposit) - 입금액을 받아와 잔액에 더해준다. '입금 완료' 출력
# 출금:(withdraw) - 출금액을 받아와 잔액에서 빼준다
                # - 이때 잔액보다 출금액이 더 크면 빼지 않고 '출금 불가' 출력
                # 출금이 되었다면 '출금 완료' 출력 
# 잔액조회(get_balance) : 현 계좌의 잔액 반환
# 계좌 정보 출력 : '예금주: {이름}, 잔액: {잔액}원' 출력
class BankAccount:
    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance
    def deposit(self,value1):
        self.balance += value1
        print('입금 완료')
    def withdraw(self, value2):
        if (self.balance > value2):
            self.balance -= value2
            print('출금 완료')
        else :
            print('출금 불가')
    def get_balance(self):
        return self.balance
    def __str__(self):
        return (f'예금주 : {self.owner}, 잔액 : {self.balance}원')

# 1. kim의 10만원 저금된 계좌를 만듭니다.
# 2. 만원 입금
# 3. 잔액 조회
# 4. 출금 만원
# 5. 출금 20만원
# 6. 계좌 정보 확인
kim = BankAccount('kim', 100000)
kim.deposit(10000)
print('현재 잔액 :',kim.get_balance())
kim.withdraw(10000)
kim.withdraw(200000)
print(kim)

```

---

```python
# 상속
# class 클래스명(조상타입)
# object : 파이썬에서 사용하는 가장 기본 객체. 조상클래스가 없다면 생략하거나 object를 작성
# 사람 - 이름, 나이, 성별
#       자기 소개
class Person(object):
    def __init__(self, name, age, gender):
        self.name = name
        self.age = age
        self.gender = gender

    def about_me(self):
        print(f'이름 : {self.name}, 나이 : {self.age} 성별 : {self.gender}')

# 직원 - 이름, 나이, 성별, 부서, 직책, 연봉
#       자기 소개, 일하기
# Person 클래스 상속
class Employee(Person):
    def __init__(self, name, age, gender, department, job, salary):
        super().__init__(name, age, gender) # super() 부모클래스
        self.department = department # 자식 클래스만 가지는 특성 추가
        self.job = job
        self.salary = salary

    # 자식 클래스만 가지는 기능 추가
    def do_work(self):
        print('일을 열심히 합니다.')

    # 물려받은 about me -> name, age, gender만 출력
    # 현재 클래스에 맞게 수정(새로 생성X, 물려받은 메서드의 내용만 변경) -> override
    def about_me(self): # 이름, 매개변수 그대로
        super().about_me()
        print(f'{self.department}부서 {self.name} {self.job}')

p1 = Employee('kim', 30, 'male', 'IT', '대리', 4000)
p1.do_work()
p1.about_me() # Person 클래스로부터 상속받은 함수 + 
              # 재정의 안했으면 -> 물려받은 함수 그대로(super클래스)
              # 재정의를 했으면(오버라이딩) -> 수정한 메서드 호출

```

1. 전자제품 클래스 설계 (상속 & 캡슐화)
스마트홈 기기 관리 시스템을 만듭니다.

Appliance (부모 클래스)

속성: brand (브랜드명)

비공개 속성: __power (전원 상태, True 또는 False, 초기값 False)

메서드:

turn_on_off(): __power를 현재와 반대 상태로 변경하고 "{brand} 전원이 켜졌습니다."/  "{brand} 전원이 꺼졌습니다."출력
is_power_on() : 외부에서 전원 상태를 확인 할 수 있는 getter

TV (자식 클래스)

Appliance 상속받기

추가 속성: channel (기본값 1)

메서드:

set_channel(ch): is_power_on이 True일 때만 채널을 변경하고 "{ch}번 채널로 변경되었습니다." 출력. 전원이 꺼져있다면 "전원을 먼저 켜주세요." 출력

2. 온라인 쇼핑몰 결제 시스템 (다형성 & 캡슐화 종합)
다양한 결제 방식을 지원하는 쇼핑몰 시스템입니다. - 어느 결제 방식을 사용해도 사용되는 메서드 이름은 똑같다!!

Payment (부모 클래스)

속성: amount (결제 금액)

메서드: process_payment() -> "결제를 진행합니다." 출력

CreditCardPayment (신용카드 결제 - 자식 클래스)

비공개 속성: __card_number (카드 번호)

process_payment() 오버라이딩:

카드 번호 뒤 4자리를 제외한 앞부분은 *로 가려서 출력합니다. (예: 1234-5678-****-****로 {amount}원 결제 완료)

KakaoPayPayment (카카오페이 결제 - 자식 클래스)

비공개 속성: __user_id (사용자 ID), __balance (페이 잔액)

process_payment() 오버라이딩:

결제 금액(amount)이 잔액(__balance)보다 많으면 "잔액이 부족하여 결제 실패" 출력

잔액이 충분하면 잔액에서 차감 후 "{__user_id}님, 카카오페이로 {amount}원 결제 완료 (남은 잔액: {__balance}원)" 출력