---
title: "table"
date: "2026-12-30"
category: "SQL"
tag: "DB"
---

테이블 생성, (테이블 구조)변경, 삭제

컬럼 데이터 타입

제약 조건

create table 테이블명 (

컬럼명 타입 [제약조건],

컬럼명 타입 [제약조건],

…

);

테이블명/컬럼명

- 문자로 시작
- 1 ~ 30자 까지 가능
- 알파벳, 숫자, 특수기호 가능
- 공백 x
- 기존 이름이나 키워드 사용 x

데이터 타입

문자데이터

- varchar2(n) : 가변 길이 문자열 (최대 4000 byte)
varchar2(10) → 최대 10byte 저장. 한글인 경우라면 3글자 정도 저장
- char(n) : 고정 길이 문자열(공백 채움, 최대 2000byte)
- CLOB : 대용량 텍스트 (character large object) 긴 글, json, html 문서 저장용
- nvarchar2(n) : 가변길이 유니코드 문자열 (DB가 한글을 지원하지 않는 설정일 때 사용)

```sql
-- 용량
--     4 : 4bytes
--         OracleBD에서 영어 1글자 1byte
--                     한글 1글자 3bytes
--     4 char : 4글자
--              영어/한글 됐고 4글자 -> 12bytes

-- 글자
--      char(용량) : 빈칸을 넣어서라도 무조건 그 용량대로 저장
--      char(5 char)
--      varchar2(용량) : 조절해서 저장 -> 용량낭비X
```

숫자 데이터

- number : 정수, 실수. 최대 40자리까지 저장. 소수점, 부호는 길이에 포함되지 않음
- number(w) : w자리까지의 수치
number(5) → -99999 ~ 99999
- number(w, d) : w는 전체 길이. d는 소수점 이하 자릿수
number(7, 2) → 전체 7자리 중 소수점 2자리

날짜, 시간 데이터

- date : 날짜 및 시간 연, 월, 일, 시, 분, 초
- timestamp : 연, 월, 일, 시, 분, 초 + ms, ns

그 외

- RAW(n) : 암호화 된 이진 데이터 저장
- BLOB : 대용량 이진 데이터 저장 (이미지, PDF, 압축파일…)
- ROWID : 테이블 내 특정 행(row)의 물리적 위치 주소
- BOOLEAN : PL/SQL에서만 사용 가능

```sql
CREATE TABLE num_temp( 
n1 number, 
n2 number(9), 
n3 number(9,2), 
n4 number(9,1), 
n5 number(7), 
n6 number(7,-2), 
n7 number(6), 
n8 number(3,5) 
     ); 
INSERT INTO num_temp(n1,n2,n3,n4,n5,n6) 
     VALUES(1234567.89,1234567.89,1234567.89,1234567.89,1234567.89,1234567.89);
 
-- number(3, 5) : 전체 자릿수가 소수점이하 자릿수보다 큰 경우, 1보다 작은 실수를 입력할 때 사용
-- 				  전체 자릿수 3, 소수점 이하 자릿수가 5
--				  3 - 5 = 2 -> 소수점 뒤에 0이 2개 붙고 뒤에 3자리가 들어와야 함 
INSERT INTO num_temp(n7, n8) VALUES (123456.89, 0.00123);
INSERT INTO NUM_TEMP(n8) VALUES (0.001);
select * from num_temp;
```

테이블 복사

```sql
-- 사원번호, 사원명, 급여 3개의 컬럼으로 구성된 emp01 테이블
CREATE TABLE emp01 (
	empno NUMBER(4),
	ename varchar2(20),
	sal NUMBER(7,2)
);

SELECT *FROM emp01;
SELECT *FROM tab;

-- 테이블 복사 - 기존 테이블과 동일한 구조를 가지는 테이블을 만들자
-- 제약조건은 복사되지 않는다.(not null만 복사)
CREATE TABLE emp02
AS
SELECT *FROM emp;
SELECT *FROM emp02;

CREATE TABLE emp03
AS
SELECT * FROM emp WHERE 1=0; -- 구조만 복사, 레코드는 복사x
SELECT *FROM emp03;

CREATE TABLE emp04
AS
SELECT empno, ename, sal FROM emp; -- 일부 복사
SELECT *FROM emp04;
```

테이블 변경

```sql
-- 테이블 변경 - 컬럼 추가, 삭제, 컬럼의 타입, 길이 변경
-- 컬럼 추가
-- emp01테이블에 문자 타입 직책(job) 컬럼 추가
ALTER TABLE emp01
ADD (job varchar2(10));
SELECT *FROM emp01;

-- emp01 테이블에 입사일(credate) 컬럼을 날짜형으로 추가
ALTER TABLE emp01
ADD (credate date);
SELECT *FROM emp01;

ALTER TABLE emp01
ADD (email varchar2(100), age NUMBER(3));
SELECT *FROM emp01;

-- 컬럼의 데이터 타입, 크기 변경
-- 데이터 타입 변경시 해당 컬럼에 데이터가 없거나 호환되는 타입이어야 함
ALTER TABLE emp01 MODIFY age varchar2(3);
SELECT *FROM emp01;

-- 컬럼명 변경
ALTER TABLE emp01 RENAME COLUMN email TO mail;
SELECT *FROM emp01;

-- 컬럼 삭제하기
ALTER TABLE emp01 DROP COLUMN age;
SELECT *FROM emp01;

ALTER TABLE emp01 DROP (credate, email, job);
SELECT *FROM emp01

-- 테이블 명 변경
ALTER TABLE emp01 RENAME TO employees01;
SELECT *FROM emp01;
SELECT *FROM employees01;

-- 테이블 삭제
DROP TABLE employees01; -- 휴지통(recycle bin)에 버려짐 -> 복구 가능
DROP TABLE employees01 purge; -- 완전 삭제 -> 복구 불가능

SELECT * FROM recyclebin; 
FLASHBACK TABLE employees01 TO BEFORE DROP;
PURGE RECYCLEBIN; -- 휴지통 비우기

```

제약 조건

not null

null 허용x

unique

중복 허용x. 
null은 중복에서 제외됨

Primary key

기본키. 
레코드 구분. 
null과 중복 허용x → 정확하게 1개의 레코드만 찾아서 작업 가능

foreign key

참조키. 
null과 중복 허용. 
참조하고 있는 컬럼의 값 중에서만 저장 가능. 
참조하고 있는 부모 테이블 삭제x
참조하고 있는 부모 테이블 레코드 삭제x, 참조 안하고 있는 레코드는 삭제o

on delete cascade : 부모 레코드 삭제시 같이 삭제
on delete set null : 부모 레코드 삭제시 null로 변경(not null 컬럼이면 사용x) 

check

저장 가능한 데이터 값의 범위, 조건을 지정하여 설정한 값만 허용

default

기본값

슈퍼키 → 후보키 → 기본키

복합키

대리키

대체키

제약 조건 선언 위치

- 컬럼 레벨 : 컬럼 정의 바로 옆. not null은 컬럼 레벨만 가능. 복합키는 컬럼 레벨 사용x

create table 테이블명 (

컬럼1 타입 primary key,

컬럼2 타입 not null,

컬럼3 타입 unique not null,

컬럼4 타입 check(컬럼 in (’M’, ‘F’)),

컬럼5 타입 check(sal > 1000),

컬럼6 타입 references 부모테이블(컬럼명)     → FK

);

- 테이블 레벨

create table 테이블명 (

컬럼1 타입,

컬럼2 타입,

컬럼3 타입,

— 하단에 제약 조건 선언

primary key (컬럼1),

foreign key(컬럼2) references 부모테이블명(컬럼) on delete set null

check (컬럼3 조건)

);

create table test(
id number,
name varchar2(30),
dept_id number,
gender char(1),
cre_date date default TO_DATE('2026-01-01', 'YYYY-MM-DD');,
primary key(id, name),  -- 복합키 선언
check (gender in ('F','M'))	
);

- 테이블 생성 후 alter로 외부에서 제약 조건 주입

CREATE TABLE emp10 (
emp_id NUMBER NOT NULL,
emp_name VARCHAR2(50) NOT NULL,
dept_id NUMBER
);
ALTER TABLE emp10 ADD PRIMARY KEY (emp_id);
ALTER TABLE emp10 ADD FOREIGN KEY (dept_id) REFERENCES dept(deptno);

- 복합키 참조

primary key (id, name)
foreign key (parent_id, parent_name) references parent_table (id, name);

- 제약조건 이름 붙이기 (필수는 아니지만 나중에 제약 조건 확인하기 좋음)

SELECT constraint_name, table_name
FROM user_constraints;

- 레코드 삽입 : 새로운 행이 추가된다.

insert into 체이블 (컬럼 리스트) values (값 리스트);

모든 컬럼에 값을 다 넣어준다면 (컬럼 리스트) 생략

선언 순서대로 값 지정

insert into 

- 제약 조건 삭제

ALTER TABLE 테이블 DROP 제약조건 ;
ALTER TABLE 테이블 DROP 제약조건명 ;

```sql
CREATE TABLE emp10 (
emp_id NUMBER NOT NULL,
emp_name VARCHAR2(50) NOT NULL,
dept_id NUMBER,
emp_job varchar2(100)
);
-- 나머지 제약 조건은 추가, not null은 변경
ALTER TABLE emp10 ADD PRIMARY KEY (emp_id);
ALTER TABLE emp10 ADD FOREIGN KEY (dept_id) REFERENCES dept(deptno);
ALTER TABLE emp10 MODIFY (emp_job NOT null)

-- 제약 조건 삭제
-- ALTER TABLE 테이블명 DROP 제약조건
-- ALTER TABLE 테이블 DROP 제약조건명
SELECT constraint_name, table_name FROM user_constraints;

-- 제약조건 이름 붙이기 (필수는 아니지만 나중에 제약 조건 확인 하기 좋음)	
CREATE TABLE emp_test(
	emp_id NUMBER,
	emp_name varchar2(20) CONSTRAINT nn_name NOT NULL,
	dept_id NUMBER,
	gender varchar(10),
	email varchar2(100), 
	CONSTRAINT pk_id PRIMARY KEY (emp_id),
	CONSTRAINT fk_dept_id FOREIGN KEY (dept_id) REFERENCES dept(deptno) ON DELETE CASCADE,
	CONSTRAINT chk_gender CHECK (gender IN ('남','여')),
	CONSTRAINT uk_email UNIQUE (email)
);  

ALTER TABLE emp10 ADD CONSTRAINT pk_emp10_id PRIMARY KEY (emp_id);	

-- 제약 조건 삭제
ALTER TABLE 테이블 DROP 제약조건 ;
ALTER TABLE 테이블 DROP 제약조건명 ;
```

```sql
CREATE TABLE dept01 (
deptno NUMBER(2),
dname varchar2(14),
loc varchar2(30) DEFAULT 'SEOUL',
PRIMARY KEY (deptno)
);

-- 10번, accounting, new york 부서 추가
INSERT INTO dept01 (deptno, dname, loc)
VALUES (10, 'ACCOUNTING', 'NEW YORK');

INSERT INTO dept01 (deptno, dname)
VALUES (10, 'ACCOUNTING', 'NEW YORK'); -- ORA-00913: 값의 수가 너무 많습니다

INSERT INTO dept01 (deptno, dname, loc)
VALUES (10, 'ACCOUNTING');  -- ORA-00947: 값의 수가 충분하지 않습니다

INSERT INTO dept01 (no, dname, loc)
VALUES (10, 'ACCOUNTING', 'NEW YORK'); -- ORA-00904: "NO": 부적합한 식별자

INSERT INTO dept01 (deptno, dname, loc)
VALUES ('10', 'ACCOUNTING', 'NEW YORK'); -- ORA-00001: 무결성 제약 조건(SCOTT.SYS_C008341)에 위배됩니다

-- 컬럼명 생략
INSERT INTO dept01 (deptno, dname, loc)
VALUES (20, 'IT', 'JEJU'); -- 기본 컬럼 순서대로 값 지정. 컬럼수 = 값수
SELECT *FROM dept01;

-- null값 삽입
-- null값을 삽입할 컬럼을 제외한 나머지 컬럼명 지정
INSERT INTO dept01 (deptno, loc)
VALUES (30, 'OSAKA');
SELECT *FROM dept01;

-- 기본값을 넣고 싶을 때도 컬럼을 제외한 나머지 컬럼명 지정
INSERT INTO dept01 (deptno)
VALUES (40);
-- 기본값이 설정된 컬럼을 제외한 나머지 컬럼 다 명시
INSERT INTO dept01 (deptno, dname)
VALUES (50,'HR');
-- INSERT INTO dept01 VALUES(50, 'HR'); -- 에러, 컬럼 리스트가 없다면 무조건 값은 컬럼 갯수만큼 넣어야함

-- null 명시 = '', NULL
INSERT INTO dept01
VALUES (60, '', NULL);
SELECT *FROM dept01;

CREATE TABLE dept02
AS SELECT * FROM dept WHERE 1=0;
-- 다른 테이블의 데이터를 조회해서 한번에 대량으로 저장
INSERT INTO dept02
SELECT * 
FROM dept
WHERE deptno IN (10,40);

-- 특정 컬럼은 고정값 or 가공해서 넣고 싶을때 유용
INSERT INTO dept02 
SELECT deptno, dname, 'SEOUL' FROM dept;

SELECT *FROM dept02;
```

- 레코드 수정

update 테이블 
set 컬럼 = 수정할 값, 컬럼2 = 값2
where 조건;

- 레코드 삭제

delete from 테이블 where 조건;

- 레코드 전체 삭제

truncate table 테이블;

```sql
-- 레코드 수정
CREATE TABLE EMP02 
AS SELECT *FROM emp;

-- 부서번호가 10번인 사원의 부서번호를 30번으로 수정
UPDATE emp02 
SET deptno = 30
WHERE deptno = 10;
-- 급여가 3000이상인 사원만 급여를 10% 인상
UPDATE EMP02 
SET sal = sal*1.1
WHERE sal >= 3000;
-- 87년도에 입사한 사원의 입사일을 오늘로 변경
UPDATE EMP02 
SET hiredate = TRUNC(SYSDATE) 
WHERE to_char(hiredate, 'YY') = '80';
-- 7788번 사원의 부서 번호는 10번, 직급은 manger로 이동
UPDATE EMP02 
SET deptno = 10, job = 'MANAGER'
WHERE empno = 7788;

UPDATE EMP02 
SET comm = 100;

SELECT *FROM emp02;

-- 레코드 삭제 (한 줄이 지워짐)
SELECT *FROM dept02;
DELETE FROM dept02; -- 테이블 구조만 남기고 전체 레코드 삭제

-- sal이 1000이하인 사원의 정보를 지우세요
DELETE FROM emp02 WHERE sal <= 1000;
-- 테이블에 있는 모든 데이터를 잘라냄
-- delete from 테이블 과 동일한 결과
-- delete는 트랜잭션 사용시 복구가 가능, truncate는 복구 불가능
TRUNCATE TABLE emp02; 
					  
SELECT *FROM emp02;
```