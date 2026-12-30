---
title: "자료구조"
date: "2026-12-30"
category: "Python"
tag: "language"
---

자료구조

데이터 저장소
변수(variable) -> 배열(array) -> 자료구조(data structure)

변수 : 한개의 값을 저장하는 공간
배열 : 여러개의 값을 묶어서 저장하는 공간(index로 구분)
자료구조 : 특징이 있는 정보를 메모리에 효율적으로 저장 및 반환하는 방법
대용량일수록 메모리에 더 빠르게 저장, 검색할 수 있다.

- 파이썬은 배열을 직접 사용하지는 않고 자료구조의 list를 대신 사용함

list : 순서가 있는 데이터의 집합(index), 중복 허용, 변경 가능

tuple : 순서가 있는 데이터의 집합(index), 중복 허용, 변경 불가

dictionary : 이름이 있는 데이터의 집합(key - value), key 중복 불가(key로 값을 검색하기 때문에)

set : 중복 없는 데이터의 집합(저장할때 미리 중복값 검사)
중복 제거, 빠른 포함 여부 검사에 사용
stack : 나중에 들어온 값을 먼저 나갈 수 있게 해주는 구조. LIFO(순서 유지)
queue : 먼저 들어온 값을 먼저 나갈 수 있게 해주는 구조. FIFO(순서 유지)

```python
'''
자료구조 : 데이터를 효율적으로 저장, 관리, 조직화하는 구조 및 방법
데이터를 어떻게 정리해두냐에 따라 프로그램 처리 속도, 메모리 사용량이 달라진다.

파이썬 기본 자료구조(컬렉션) - 특징, 선언, 검색
1. list : 순서가 있는 데이터의 집합, 중복 허용, 변경 가능
2. tuple : 순서가 있는 데이터의 집합, 중복 허용, 변경 불가
3. dict : 이름이 있는 테이터의 집합(key - value), key 중복 불가(key값으로 검색)
4. set : 중복 없는 데이터의 집합(저장할 때 미리 중복값 검사), 중복 제거, 빠른 포함 여부 검사에 사용
'''

# 리스트 생성
# 변수 = [값1, 값2, 값3]
list1 = [10,20,30,40]
print(list1[0])
print(list1, type(list1))

list2 = ['abc',123, 3.14, True]
# list() , range 사용해 리스트 생성 가능
list5 = list(range(10))
print(list5)

# 빈 리스트 생성
empty_list1 = []
empty_list2 = list()

color = ['red','blue','yellow']
print(color)
for c in color:
    print(c)

print(color[-1])
print(color[-3])

# 슬라이싱 : 리스트의 인덱스를 사용해 전체 리스트에서 일부를 잘라내 반환
aa = list(range(10))
print(aa) #[0,1,2,3,4,5,6,7,8,9]
print(aa[0:3]) #[0,1,2]
print(aa[5:]) #[5,6,7,8,9]
print(aa[:5]) #[0,1,2,3,4]
print(aa[:]) #전체
print(aa[-7:-1]) #[3,4,5,6,7,8]
print(aa[-9:4]) #[1,2,3]
print(aa[-2:5]) #정상적이지 않은 범위 -> []
print(aa[-50:50]) #범위를 넘어가는 슬라이싱 -> 자동으로 최대 범위 지정

# list[시작인덱스:마지막인덱스-1:증가값]
print(aa[::2]) #[0,2,4,6,8]
print(aa[::-1]) #[9,8,7,6,5,4,3,2,1,0]
print(aa[2:7:3]) #[2,5]

# 리스트 연산
# list + list : 리스트 합치기(새로운 리스트 생성)
b = [10,20,30]
c = [30,40,50]
d = b+c
print(d,type(d))
print(b)

e = b * 5
print(e)

# in : 포함하고 있으면 True
print(10 in e)
print('blue' in color)
print('black' in color)
```

```python
# list의 함수(기능)

list1 = ['AAA', 'B', "c", "D", "E"]
print(len(list1)) #리스트에 저장된 데이터 개수 반환

'''
리스트 추가
리스트.append(값) : 기존 리스트 맨 끝에 값 추가
리스트.insert(인덱스,값) : 입력한 인덱스 위치에 값 추가, 기존 데이터는 1자리씩 밀림
리스트.extends([리스트]) : 기존 리스트 안에 절달받은 리스트 값들을 추가
'''
print('list1 : ', list1)

list1.append('ZZ')
print('list1 : ', list1)

list1.insert(2,"TT")
print('list1 : ', list1)

list1.extend(['apple','banana'])
print('list1 : ', list1)

'''
리스트 삭제
리스트.remove(값) : 리스트 내 특정 값 삭제. 없는 데이터 삭제시 에러
                    중복 값이 있는 경우 제일 맨 앞의 데이터만 삭제
리스트.pop() : 맨 마지막 값을 반환하면서 삭제
리스트.pop(인덱스) : 인덱스 번호에 있는 값을 반환하면서 삭제
del 리스트[인덱스]
'''
list1.remove('apple')
print('list1 : ', list1)

print(list1.pop())
print('list1 : ', list1)

print(list1.pop(2))
print('list1 : ', list1)

del list1[0:2]
print('list1 : ', list1)

list2 = [1,2,3,4]
list2[2:] = []
print(list2)

'''
리스트 수정 - 리스트[인덱스] = 값
'''
list3 = ['수박','딸기','복숭아','자두']
list3[1] = '레몬'
#list3[7] = '키위' -> 인덱스 범위를 벗어나면 오류 
print(list3)
list3[2:4] = [10,20]
print(list3)

list4 = [12,20,30]
list4[1:2] = [40,50,60]
print(list4)
```

```python
# 리스트에서 사용할 수 있는 기능(함수)

# 특정 값의 개수 구하기
a = [1,2,4,6,2,5,6,7]
print(a.count(6))
print(a.count(10))

# 순서 뒤집기
print(a[::-1]) #원본이 바뀌지 않음
print('a[::-1] 수행 후 a : ',a)  
a.reverse() #원본이 바뀜
print('a.reverse 수행 후 a : ',a)

# 정렬
c1 = [10,20,50,60,30,40]
c1.sort() #오름차순 정렬, 원본이 바뀜
print(c1)
c1.sort(reverse=True) #내림차순 정렬
print(c1)

c2 = [10,20,50,60,30,40]
c3 = sorted(c2,reverse=True) #정렬된 새로운 리스트 반환, 원본이 바뀌지 않음
print(c2, c3)

# 모든 요소 삭제하기
a = [1,2,3]
a.clear() #원본이 바뀜
print(a)
```

```python
# 리스트 복사
a=[0,0,0,0,0] # a에 리스트의 주소값이 저장됨
b = a   # b에 a가 가지고 있는 주소값이 복사되어 저장됨 (하나의 리스트를 a,b가 가리키고 있는 상태)
print(a) #[0, 0, 0, 0, 0]
print(b) #[0, 0, 0, 0, 0]

b[2] = 99 #독립된 리스트 아님
print(a) #[0, 0, 99, 0, 0]
print(b) #[0, 0, 99, 0, 0]
print(a is b) #True

# hard copy : 똑같은 데이터를 가지고 있는 리스트를 하나 더 생성
a2 = [0,0,0,0,0]
b2 = a2.copy()

print(a2)
print(b2)

print(a2 == b2)
print(a2 is b2)

b2[2] = 99
print(a2)
print(b2)
```

```python
#이차원 리스트 : 일차원 리스트가 여러개 모여있는 형태(행렬 표현시 많이 사용됨)
# 선언 : [[],[],[]]
# 검색 : list[인덱스][인덱스]

# 5명의 학생 - kor, math, eng

kor_score = [49, 79, 20, 100, 80]
math_score = [43, 59, 85, 30, 90]
eng_score = [49, 79, 48, 60, 100]

a_class = [kor_score, math_score, eng_score]
print(a_class)

# a_class에서 국어 성적 중 2번 학생의 성적을 출력
print('국어 성적 중 2번 학생: ', a_class[0][2],'점')

# 이차원 리스트는 일차원 리스트의 주소값을 모아서 저장
math_score[0] = 1000
print(a_class)

a_class[1][0] = 100
print(a_class)
print(math_score)
print()

# 이차원 리스트를 for문으로 하나씩 출력
for s in a_class:
    print(s)

for s1 in a_class: # 일차원 리스트
    for s2 in s1: # 일차원 리스트에서 값 1개씩 추출
        print(s2, end=' ')
print()

# len(이차원 리스트)
print(len(a_class)) # 가지고 있는 1차원 리스트 수 반환
# 데이터 수 구하기
total = sum(len(row) for row in a_class)
print(total)
```

```python
# enumerate() : 리스트 값에 인덱스를 붙여서 출력
for value in enumerate(['a','b','c']):
    print(value) # tuple(인덱스, 값)

for i, v in enumerate(['a','b','c']):
    print(i,v) # 언패킹

sentence = 'Python is a versatile programming language that is widely used in web development'
# 단어를 value로, 단어 순서(인덱스)를 키로 가지는 딕셔너리 d1 선언
# sentence를 단어 단위로 잘라냄 -> list
# for 동작 -> (인덱스, 단어) 하나씩 가져옴
# 키:값 형태로 {}에 저장
li = sentence.split()
d1 = {}
for i in enumerate(li):
    d1[i[0]] = i[1]
print(d1)

d2 = {index:word for index, word in enumerate(sentence.split())}
print(d2)

# zip() : 여러개의 리스트에서 같은 인덱스에 있는 데이터를 모아서 압축
alist = ['a1','a2','a3']
blist = ['b1','b2','b3']

for value in zip(alist,blist):
    print(value)

a, b, c = zip((1,2,3),(10, 20, 30),(100,200,300))
print(a, b, c)

result = [ sum(x) for x in zip((1,2,3),(10, 20, 30),(100,200,300))]
print(result)

for i, (a, b) in enumerate(zip(alist, blist)):
    print(i, a, b)

# zip을 사용해 딕셔너리 만들기 
keys = ['name', 'age', 'city']
alice = ['Alice', 20, 'Jeju']
scott = ['Scott', 30, 'Seoul']
jane = ['Jane', 40, 'New York']

alice_info = dict(zip(keys, alice)) # 사람이 한명이라면
print(alice_info)
# 사람이 여러명이라 [{},{},{}..] 형태로 묶어주려면
people = [alice, scott, jane]
people_dicts = [dict(zip(keys, person)) for person in people]

print(people_dicts)
```

---

```python
# 튜플 선언
t1 = (10,20,30)
print(t1, type(t1))

i2 = (10)
print(i2,type(i2))

t2 = (10,) # 값이 1개만 있는 tuple 선언
print(t2,type(t2), len(t2))

t3 = 10,20,30
print(t3,type(t3), len(t3))

# 빈 튜플 선언
et1 = ()
et2 = tuple()
print(et1, et2)

t4 = (range(10))
print(t4)
t5 = tuple(range(1,10))
print(t5)
t6 = tuple(range(1,10,2))
print(t6)

print(t1[0])
print(t5[:3])
print(t1[::-1])
```

```python
# 튜플 오류 상황 : 수정, 삭제, 추가 불가
t1 = (10,20,30)
#t1[0] = 40
#del t1[0]
del t1 # del 변수 -> 변수 삭제 -> 주소값 잃어버림 -> tuple 삭제
print(t1)

#튜플 연산: 원본 변형X
t3 = t1+t2
print(t3)

t4 = t1*3
print(t4)
```

```python
# 한 번 생성하면 값을 변경할 수 없다.
# element(요소)의 순서와 값의 의미가 명확하고 고정된 데이터를 다룰때 적합

# RGB색상코드
color_red = (255,0,0)

#설정값
db_confing = ('localhost', 3306, 'admin', 'password')

#위치마다 의미가 다른 데이터가 묶인 경우
fruits = ['apple', 'banana', 'cherry']
#사람 정보(이름, 나이, 직업) -> 순서가 바뀌면 안됨!!
user1 = ('kimsolde',15,'Engineer')

# 튜플은 크기 고정 -> 메모리를 적게 차지, 생성/읽기 속도가 빠름
# 대용량 고정 데이터를 다룰 때 tuple 사용하면 좋음

# 튜플 수정 방법 : 튜플 -> 리스트 -> 튜플
my_tuple = (10,20,True)

my_list = list(my_tuple)
print(my_list,type(my_list))
my_list.append('abc')

my_tuple2 = tuple(my_list)
print(my_tuple2,type(my_tuple2))

for data in my_tuple2:
    print(data)
```

---

```python
# set 선언 - 중복 없음. 순서X -> 인덱스X
s = {1,2,3,1,2,4}
print(s)

#인덱스 접근 X
for i in s:
    print(i)

#추가
s.add(5)
print(s)

s.add(1) #이미 존재하는 값이면 추가되지 않음
print(s)

#삭제
s.remove(1)
#s.remove(10) KeyError 없는 값 삭제시 오류
if 10 in s:
    print('10이 있으면 삭제')
    s.remove(10)
else:
    print('10없음')

s.discard(10) # 없는 값을 삭제해도 오류 발생X 
print(s)

s.update([1,3,5,7,8]) # 추가
print(s)

# list -> set -> list
user_ids = ['user1', 'user2', 'user3','user1','user3']
# 리스트를 set으로 변환하여 중복 제거 후
unique_user_ids = set(user_ids)
# 다시 리스트로
unique_user_ids_list = list(unique_user_ids)
print(unique_user_ids_list)

# 한줄로 표현
print(list(set(user_ids)))
```

```python
# 집합 연산 (두 데이터 집합 간의 공통점, 차이점 비교)
py_class = {'scott','james','adam'}
js_class = {'bob', 'david','scott'}

# 합집합
print('전체 학생1 : ',py_class.union(js_class))
print('전체 학생1 : ',py_class | js_class)

# 교집합
print('두 과목 다 듣는 학생 : ', py_class.intersection(js_class))
print('두 과목 다 듣는 학생 : ', py_class & js_class)

# 차집합
print('파이썬만 듣는 학생 : ', py_class.difference(js_class))
print('파이썬만 듣는 학생 : ', js_class - py_class)
```

```python
# 패킹 : 한 변수에 여러개의 데이터를 할당
# 언패킹 : 묶여있는 여러개의 데이터를 각각의 변수로 반환

t = 1,2,4 #tuple로 packing
a,b,c = t #unpacking

print(t,a,b,c)

list1 = ['a','b','c','d']
a,b,c,d = list1
print(list1,a,b,c,d)
#a,b,c,d,e = list1 #error

list2 = ['scott','alice','david','bob','jane']
# enumerate(리스트) : 순서대로 하나씩 뽑아서 (index, 값) 출력
for i in enumerate(list2):
    print(i)

#for문에서도 자동 언패킹 가능
for index, value in enumerate(list2):
    print(f'{value}학생은 {index+1}등입니다.')
```

---

```python
# stack : 나중에 들어온 값을 먼저 나갈 수 있게 해주는 구조. LIFO(선입후출)
# 저장 -> 맨 뒤
# 꺼낼 때는 마지막 데이터만

s = [1, 2, 3, 4, 5]
s.append(10)
print('저장 후 : ', s)
print('값 추출 : ', s.pop())
print('추출 후 : ', s)

# queue : 먼저 들어온 값을 먼저 나갈 수 있게 해주는 구조. FIFO(선입선출)
# 저장 -> 맨 뒤
# 꺼낼 때는 첫번째 데이터만

q = [1, 2, 3, 4, 5]
q.append(10)
q.append(20)
print(q)
print(q.pop(0))
print(q.pop(0))
print(q.pop(0))
print(q)

word = input("Input a word : ")
word_list = list(word)
print(word_list)

result = []
for _ in range(len(word_list)):
    result.append(word_list.pop())

print(result)
```

---

```python
'''
dictionary : 이름이 있는 데이터의 집합(key - value)
            key 중복 불가(key 값으로 검색하기 때문에), 변경X
            vlaue 중복, 변경 모두 가능
선언 {key:value, key:value}
'''
dic1 = {1:'a',2:'b',3:'c'}
print(dic1,type(dic1))

dic2 = {'name':'solde', 'age':16, 'job':'programmer'}
print(dic2)

dic3 = dict()
print(dic3)

# 검색(특정 값 호출)
# 1) [key] 딕셔너리[key]
print(dic1[1])
print(dic2['name'])
#print(dic2['gender']) # 없는 키 요청시 -> keyerror 발생

# 2) 딕셔너리.get(key)
print(dic1.get(1))
print(dic2.get('age'))
print(dic2.get('gender')) # 없는 키 요청시 -> None 반환

# 3) 딕셔너리.get(key, 기본값)
print(dic2.get('gender','남자'))

#추가
dic2['gender'] = '여자'
print(dic2)

# 삭제
del dic2['gender']
print(dic2)

```

```python
student = {'학번':10000, '이름':'김스캇','학과':'컴공'}

# key값만 구하기
print(list(student.keys())) # dict_keys 버리고 list로 가져옴

for i in student: # in 딕셔너리 -> key값만 꺼내와서 저장
    print(i, student[i])

# value값만 구하기
print(list(student.values())) # dict_values 버리고 list로 가져옴

#엔트리(k-v 한 쌍) 구하기 : tuple(키,값) 형태로 반환
print(list(student.items())) 

for k, v in student.items():
    print(k,v)

#키가 있는지 확인 : in
print('이름' in student)

if '주소' not in student:
    student['주소'] = '서울 종로구'
print(student)
```

```python
participants = ["leo", "kiki", "eden",'kim'] # 선수 명단
completions = ["kiki", "eden"] # 완주한 선수 명단

# 완주하지 못한 선수의 이름을 출력하자
# 이름 -> 등장 횟수
dic = dict()
for i in participants:
    dic[i] = 1

for j in completions:
    dic[j] -= 1

for k, v in dic.items():
    if (v==1):
        print(k)

count = {}
for p in participants:
    count[p] = count.get(p,0) + 1

for c in completions:
    count[c] -= 1

for name, c in count.items():
    if c == 1:
        print(name)

# 정수로 이루어진 리스트를 받아서 가장 많이 등장한 숫자를 출력하세요
# max(리스트)

nums = [1, 3, 2, 3, 4, 1, 3, 2, 1, 1, 2 ,2]
dic2 = dict()
for i in nums:
    if (i in dic2) :     #dic2[i] = dic2.get(i,0) + 1
        dic2[i] += 1
    else:
        dic2[i] = 1

for j in dic2:
    if (max(list(dic2.values())) == dic2[j]):
        print(j)
```

```python
#1. 8월 3일부터 7일까지의 삼성전자 종가를 저장
dic1 = {'26/08/03':239500,'26/08/04':240000, '26/08/05':246000, '26/08/06':230500, '26/08/07': 231000}
#2. 7월 31일 종가 추가
#{'26/07/31': 262500}
dic1['26/07/31'] = 262500
print(dic1)

# 3. 주가가 제일 높은 날
for i in dic1:
    if (max(list(dic1.values())) == dic1[i]):
        print(f'최고가 : {i} : {dic1[i]}')

max_price = 0
max_day = ''
for day, price in dic1.items():
    if price > max_price:
        max_price = price
        max_day = day
print(f'주가가 가장 높은 날 : {max_day}')

max_day2 = max(dic1) # max(딕셔너리)  -> 키 값만 비교해서 가장 큰 값 반환
print(max_day2)

# max(딕셔너리, key=비교 기준)
# 딕셔너리.get : get()함수 호출X, get함수 자체를 넘김 -> 
# 1. max가 dic1의 키 뽑아내서
# 2. get함수한테 키 전달 -> value 추출
# 3. value 비교해서 제일 큰 값의 키 반환
max_day2 = max(dic1, key=dic1.get)
print(max_day2)

# 4. 주가가 가장 낮은 날
# 출력 결과 [ '최저가' : {날짜}, {가격}원 ]
for i in dic1:
    if (min(list(dic1.values())) == dic1[i]):
        print(f'최저가 : {i} : {dic1[i]}')

min_day = min(dic1, key=dic1.get) #value가 최소값이 key를 반환
print(f'최저가 : {min_day} : {dic1[min_day]}')

# 5. 모든 날짜의평균 종가 계산해서 출력
# sum(리스트) -> 합계
print('평균 종가 : ', sum(list(dic1.values())) // len(list(dic1.values())))

# 6. 날짜를 기준으로 오름차순 정렬
sorted_dic = dict(sorted(dic1.items()))
print(sorted_dic)

# 7. 가격을 기준으로 오름차순 정렬
# item(k-v)에서 value 값만 반환하는 함수 선언
def get_value(item):
    return item[1]
# itmes() -> (k,v), (k,v), (k,v)...
# key=get_value -> tuple마다 get_value함수 수행
# sorted() -> get_value 반환 값으로 정렬
# get_value가 반환한 값을 기준으로 정렬
sorted_dic2 = dict(sorted(dic1.items(), key=get_value, reverse=True))
print(sorted_dic2)
```