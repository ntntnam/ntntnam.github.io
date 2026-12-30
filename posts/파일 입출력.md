---
title: "파일 입출력"
date: "2026-12-30"
category: "Python"
tag: "language"
---

file : 컴퓨터를 실행할 때 가장 기본이 되는 단위, 실제 데이터가 담긴 곳

directory : 파일이 모여있는 곳, 파일과 하위 디렉토리를 담아서 관리하는 공간

1. open 파일 열기
2. 파일 처리
3. close 파일 닫기

open(’파일 경로’, ‘모드’, ‘인코딩’)

‘r’ : 읽기 모드(기본값)

‘w’ : 쓰기

‘a’ : 이어 쓰기

‘r+’ : 읽기/쓰기 겸용

‘t’ : 텍스트 모드

‘b’ : 이진 모드 (이진 파일 처리)

읽어오기

파일.read() : 파일 전체의 내용을 하나의 str로 가져옴

파일.readline() : \n을 기준으로 한줄 읽어오기

파일.readlines() : \n을 기준으로 한줄씩 읽어와서 list로 묶어서 반환

출력 (프로그램에서 파일로 내보내기)

파일이 없다면 만들어서 출력

write() : str 한개 파일로 출력. 자동 줄바꿈X

writelines() : 리스트, 튜플을 받아서 한번에 출력

한글처리  encoding='utf-8'

문자도 이진수로 바꿔서 저장
인코딩 :  자연어 -> 기계가 이해할 수 있는 이진수로 매핑하는 규칙
디코딩 : 인코딩 된 데이터를 원래 의미있는 형태로 되돌리는 과정
아스키 코드 : 특수기호, 숫자, 알파벳 -> 어떤 숫자로 저장할지 약속

cp949 : 한국 window환경에서 쓰는 한글 전용 문자 집합(character-set)
utf-8 : 전세계 문자를 표현하는 유니코드 기반 문자 집합(한글 있음) 글자 - 번호

```python
import os
print(os.getcwd())

f = open('count.txt','w',encoding='utf-8')
for i in range(1,11):
    data = f'{i}번째 줄입니다.\n'
    f.write(data)
f.close()

f = open('count.txt','a',encoding='utf-8')
for i in range(11,21):
    data = f'{i}번째 줄입니다.\n'
    f.write(data)
f.close()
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