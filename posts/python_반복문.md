---
title: "반복문"
date: "2026-12-30"
category: "Python"
tag: "language"
---

반복문 : 원하는 만큼 반복할 수 있다.
for : 횟수 반복
while : 조건이 맞는 동안 반복
continue : 해당 반복 회차만 건너뛰고 다음 반복을 진행함
break : 반복문 종료
else : 반복문이 정상적으로 끝나면 마지막에 한번 실행 (break로 반복문 중단한 경우 실행 안됨)


for 변수 in sequence(순서열-리스트, str, range()):
    반복할 문장
    반복하는 문장이 끝나면 in절로 가서 다음 요소를 꺼내 변수에 저장, 수행문 실행
    더이상 꺼내올 요소가 없으면 반복 끝

```python
for i in 'hello':
    print(i)
print('for1 종료')

#변수에 저장된 값 사용X - 변수를 사용하지 않는다면 변수명을 _로 작성
for _ in '12345':
    print("hello")
print("for2 종료")

#range(시작값, 끝값+1, 증가값) -> 시작값(=0)과 증가값(=1)은 생략 가능
print(list(range(10)))
print(list(range(1,11)))
print(list(range(0,10,2)))

for i in range(5):
    print(f'{i}번째 반복')

total = 0
for i in range(1,11):
    total += i
print(total)

for data in ['apple', 'banana', 'fig']:
    print(data)
    
    
# 구구단
num = int(input("몇단을 보여줄까요? : "))
for i in range(2,10):
    print(f'{num} * {i} = {num*i}')
```

```python
# 다중 for문 : for문 안에 for문이 들어있음 
# 가급적 2중 for문 넘어가지 않게

for i in range(3):
    for j in 'ABC':
        print(i,j)

# 1 ~ 9까지 증가하는 코드를 8번 반복하세요
for i in range(2,10):
    print(f'{i}단')
    for j in range(1,10):
        print(f'{i} * {j} = {i*j}')
```

```python
# break
for i in range(3):
    for j in range(1,5):
        if j == 3:
            break # 다중 for문 - break : break문을 가지고 있는 for문만 중단
        print(i,j)

for a in range(5):
    print(a,'회차 반복')
else:
    print('반복이 정상적으로 끝났습니다.')

for a in range(10):
    if a == 2:
        break
    print(a,'회차 반복')
else:
    # 반복문이 break 없이 끝까지 모두 실행되었을 때만 실행됨
    print('반복이 정상적으로 끝났습니다.')

numbers = [1,3,5,7,9]
target = 4 #numbers에서 찾아야하는 값
for i in numbers:
    if (target == i):
        print(target,"이 존재합니다.")
        break
else :
    print(target,"이 존재하지 않습니다.")

# continue
for i in range(5):
    if i == 1:
        continue
    print("*"*i)

# 1 ~ 30 사이의 숫자중에서 7의 배수만 출력하세요
# 7의 배수가 아니라면 print 수행하지 않고 다음 회차로 넘어감
for i in range(1,31):
    if (i % 7 != 0):
        continue
    print(i)
```

```python
# while : 지정한 조건식이 True인 동안 반복 실행
# 무한루프에 빠지지 않도록 주의
'''
while 조건식:
    조건이 True인 동안 수행
'''

count = 1
while count <= 5:
    print(f'현재 카운트 : {count}')
    count+=1
else : print('반복 종료')

# 무한 루프와 break : 의도적으로 무한 반복을 만든 뒤, 특정 조건에서 break로 탈출
# 사용자의 입력을 지속적으로 받아야 하는 경우
while True:
    user_input = input('종료하려면 q를 입력하세요 : ')
    if user_input == 'q':
        print("프로그램을 종료합니다.")
        break
    print(f"입력한 값 : {user_input}")

while 0:
    print('수행문')
else:
    print('while 종료')

#십진수를 이진수로 변환하는 프로그램
#십진수를 2로 계속 나눈 후 그 나머지를 역순으로 취하면 이진수가 된다.
decimal = 7
result = '' # 이어쓰기를 위한 str

while decimal > 0 :
    remainder = decimal % 2 # 2로 나눈 나머지 값
    decimal = decimal // 2 # 2로 나눈 몫
    result = str(remainder)  + result

print(result)
```