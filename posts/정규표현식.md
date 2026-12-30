---
title: "정규표현식"
date: "2026-12-30"
category: "Python"
tag: "language"
---

```python
# 정규 표현식으로 문자열 다루기
# 긴 문자열에서 원하는 형태의 문자열 찾기
# 형식이 정해진 문자열의 포맷이 맞는지(전화번호, 이메일...)

# 정규 표현식 : 특정 문자의 규칙을 찾고 가공하는 방법
# regular express
import re

# match : 패턴(정규표현식)으로 시작시 패턴에 맞는 문자열을 검색
pattern = 'life'
script = 'life is egg'
# script가 pattern으로 시작하면(매칭된다면) 해당 패턴에 맞는 문자열을 가져옴
result = re.match(pattern, script).group()
print(result)

# search(패턴, 문자열) : 패턴에 맞는 문자열을 가져옴(위치 상관 없음)
pattern = 'life'
script = 'life is egg'
result = re.search(pattern, script).group()
print(result)

# 한국 전화번호인지 확인
pattern_tel = '010-[0-9]{4}-[0-9]{4}'
t1 = '01012341234'
t2 = '010-1234-abcd'
t3 = '010-1234-1234'

tel_list = [t1, t2, t3]
for i in tel_list:
    if re.match(pattern_tel, i):
        print(i,'는 전화번호가 맞습니다')
    else:
        print(i,'는 전화번호가 아닙니다.')
```

```python
import re

# findall(패턴, 문자열)
script = '사과 500원, 바나나 1000원, 포도 2500원'
# 주어진 문자열에서 숫자값만 뽑기
pattern = r'\d+'
result = re.findall(pattern, script)
print(result)

text = "email: user1@naver.com, email: user2@google.com"
# 캡쳐링 : 패턴에 일치하는 문자열을 저장해서 사용하는 기능
# 캡쳐하고 싶은 부분을 ()로 감싸줌 -> 해당 부분 저장해놨다가 꺼내서 사용 가능
# @ 앞부분의 아이디만 추출하고 싶을 때

#findall 패턴에 ()가 있으면
# 1. 전체 패턴 매칭
# 2. ()안에 지정된 부분만 추출해서 리스트로 반환
ids = re.findall(r'email: (\w+)@',text)
print(ids)
# (?: )비 캡쳐링 - 묶기만 하고 메모리에 저장할 필요가 없을때
# ()가 여러개라면 tuple로 묶어서 저장
ids2 = re.findall(r'email: (?:\w+)@',text)
print(ids2)

ids3 = re.findall(r'email: (\w+)@([\w.]+)',text)
print(ids3)

# 전체 문자열에서 내가 원하는 부분만 쏙 빼내기
# 대상 문자열: 아이디와 이메일 주소
text = "user123 (user123@example.com) user456 (user456@example.com)"
p = r'(\w+) \((\w+@[\w.]+)\)'
result = re.findall(p,text)
for u_id, email in result:
    print(f'아이디 {u_id}, 이메일 {email}')
```

```python
import re
# split(패턴, 문자열) : 정규표현식 패턴으로 문장을 나눔
sentence = ('I love a lovely dog, really. I am not telling a lie.' 
            'What a pretty dog! I love this dog.')
# 문장별로 나누기
result1 = re.split(r'[.?!]', sentence)
print(result1)

data = 'a:3; b:4; c:5' # -> 딕셔너리에 저장
dict1 = {}
for k in re.split(r';', data):
    s = re.split(':', k)
    dict1[s[0]] = int(s[1].strip())
print(dict1)

dict2 = {k:int(v.strip()) for k, v in (item.split(':') for item in data.split(';'))}
print(dict2)

items = re.findall(r'(\w):(\d)', data)
dict3 = {k:int(v.strip()) for k,v in items}
print(dict3)

# sub(패턴, 대체할 문자열, 전체 문자열)
sentence = ('I love a lovely dog, really. I am not telling a lie.' 
            'What a pretty dog! I love this dog.')
# dog -> cat
result2 = re.sub(r'dog', 'cat', sentence)
print(result2)

words = 'I am home now. \n\n\nI amd with my cat. \n\n'
print(words)
#공백 삭제
print(re.sub(r'\n', '', words))
```

```python
import os, re
#print(os.getcwd())

# 파일 내용 읽어오기
with open(r'Aug18/friends101.txt', 'r') as f:
    script101 = f.read()

# Monica의 대사 출력 및 저장
pattern = r'Monica:.+'
mlines = re.findall(pattern, script101)
for i in mlines[:5]:
    print(i)

# Monica의 대사만 저정
m = '' 
for i in mlines:
    m += i + '\n'
with open('Aug18/monica.txt','w') as f:
    f.write(m)
```

```python
import re
# 파일 내용 읽어오기
with open(f'Aug18/friends101.txt') as f:
    script101 = f.read()

# 등장인물 리스트 만들기(중복x)
p1 = r'[A-Z][a-z]+:'
cha1 = re.findall(p1, script101)
cha2 = list(set(cha1))
cha3 = [i[:-1] for i in cha2]
print(cha3)

cha4 = [x[:-1] for x in set(re.findall(r'[A-Z][a-z]+:', script101))]
print(cha4)

# 특정 단어의 예문만 뽑아서 파일로 저장하기
# 1. 줄별로 대사 추출
# 2. 대사 안에 특정 단어가 있는지 검색(단어를 뽑는게 아님)
with open(f'Aug18/friends101.txt') as f:
    sentences = f.readlines()
# 대사만 선택
lines = [i for i in sentences if re.match(r'[A-Z][a-z]+:', i)]
# 특정 단어가 있는지 검색
lines = [i for i in sentences if re.match(r'[A-Z][a-z]+:', i) and re.search('take', i)]
for i in lines:
    print(i)
```

```python
import re
# greedy : .+ 최대한 많이 매칭한다는 뜻
# lazy : .+? 최대한 적게 매칭한다는 뜻

example = '저는 00년에 태어났습니다. 02년에는 월드컵이 있었습니다. 지금은 2026년입니다.'

# 년도만 출력해보자
# 숫자로 시작 - 제일 마지막에 있는 '년'
print(re.findall(r'\d.+년', example))
print(re.findall(r'\d.+?년', example)) # 탐욕 제어
print(re.findall(r'\d+.년', example))
```