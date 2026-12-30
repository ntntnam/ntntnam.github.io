---
title: "etc"
date: "2026-12-30"
category: "SQL"
tag: "DB"
---

트랜잭션

데이터를 다루는 논리적인 작업 단위

하나의 작업에 사용되는 sql문(insert, update, delete)들을 묶은 단위

** all or nothing → 전체가 수행되거나 또는 전혀 수행되지 않아야 함

장애가 일어날 때 데이터를 복구하는 작업의 단위가 됨

동시에 같은 데이터를 다룰 때 작업을 서로 분리하는 단위가 됨

- 계좌 이체 작업 : 하나의 작업에 여러 sql문이 수행됨 → 작업 단위로 묶음
    
    A의 잔액 -금액
    
    → update 계좌 set 잔액 = 잔액-금액 where 계좌번호=’A’
    
    B의 잔액 +금액 
    
    → update 계좌 set 잔액 = 잔액+금액 where 계좌번호=’B’
    

1. 트랜잭션 시작
2. SQL문(insert, update, delete) 수행 → 필요한 데이터를 버퍼로 꺼내옴
3. 문제 없으면 commit; 
버퍼에서 한 작업을 DB에 저장(영구 저장)
문제 발생 rollback;
버퍼 지움(DB에 저장x)

COMMIT : 트랜잭션 내 모든 sql작업이 정상적으로 끝나면 DB에 변경 사항을 영구 저장한다. (트랜잭션 종료)

ROLLBACK : 작업 중 문제가 발생하면 트랜잭션 시작 이전 상태로 되돌린다. (트랜잭션 종료) 

AUTO COMMIT : sql문 한 줄 수행할 때마다 자동 commit이 됨. 

트랜잭션 중이어도 자동으로 commit되는 경우

- 툴에서 정상적으로 종료
- DDL : create, alter, drop, truncate
- DCL(권한 부여) : grant, revoke

```sql
SELECT *FROM dept01;
-- 없으면
CREATE TABLE DEPT01 
AS SELECT *FROM dept;

DELETE FROM dept01;
SELECT *FROM dept01;

ROLLBACK; -- 삭제 이전으로 되돌림

SELECT *FROM dept01;

DELETE FROM dept01 WHERE deptno = 20;
SELECT *FROM dept01;
COMMIT; -- db에 저장, 트랜잭션 끝
		-- 트랜잭션 시작
SELECT *FROM dept01;
ROLLBACK; -- 트랜잭션 시작지점으로 되돌림
SELECT *FROM dept01;

DELETE FROM dept01;
SELECT *FROM dept01;

COMMIT;

INSERT INTO dept01 VALUES (10,'A','SEOUL');
INSERT INTO dept01 VALUES (20,'B','JEJU');
INSERT INTO dept01 VALUES (30,'C','PANGYO');
SELECT *FROM dept01;
COMMIT;
SELECT *FROM dept01;
```

세션 : 데이터베이스 접속을 시작으로 종료하기까지 전체 기간

세이브 포인트 : 현재 트랜잭션을 작게 분할. 원하는 지점까지만 롤백

```sql
DELETE FROM dept01 WHERE deptno = 40;
COMMIT;

DELETE FROM dept01 WHERE deptno = 30;
SAVEPOINT c1;-- 롤백 지점 지정

DELETE FROM dept01 WHERE deptno = 20;
SAVEPOINT c2;

DELETE FROM dept01 WHERE deptno = 10;

SELECT *FROM dept01;
-- c2로 롤백
ROLLBACK TO c2; 
SELECT *FROM dept01; -- 10번 부서만 롤백됨

ROLLBACK TO c1; 
SELECT *FROM dept01; -- 10번, 20번 부서만 롤백됨

ROLLBACK; 
SELECT *FROM dept01; -- 10번, 20번, 30번 부서가 롤백됨
```

LOCK(블로킹) 발생

insert - PK, unique 중복 데이터 삽입시

update - 같은 행을 건드리면 무조건 대기. 서로 다른 행을 update하는 경우에는 락 대기가 발생하지 않고 즉시 처리

delete - 세션 A가 삭제 중인 행을 세션 B가 동시에 delete하거나 update하려 할 때 세션 B는 세션 A의 트랜잭션이 끝날 때까지 대기.

교착상태 (dead lock) - 서로 락이 걸린 자원을 풀어주기를 기다림

A
update dept01 dname=‘영업’ where deptno = 10; — 10번 락

B
update dept01 dname=‘구매’ where deptno = 20; — 20번 락

A
update dept01 dname=‘HR’ where deptno = 20; — 락으로 인한 대기

B
update dept01 dname=’RD’ where deptno = 10; — 락으로 인한 대기

```sql
SELECT * FROM dept01;
UPDATE dept01 SET dname = 'HR' WHERE deptno = 10;
UPDATE dept01 SET dname='IT' WHERE deptno=10;
COMMIT;
```

트랜잭션 성질

원자성 : all or nothing

일관성 : 무결성 제약조건을 위배하면 트랜잭션은 에러를 발생시키고 취소

고립성 : 하나의 작업(트랜잭션)이 완료될 때까지 다른 트랜잭션이 중간 결과를 조회하거나 수정x

지속성: commit된 결과는 영구 저장한다.

오라클 객체

테이블 : 표형식으로 데이터 저장 객체

데이터_딕셔너리

DB의 모든 정보를 저장하고 있는 읽기 전용 테이블. 

DDL 실행시 자동으로 내용 업데이트 함.

USER_ : 내가 만든 객체(테이블, 인덱스…) 정보 조회

ALL_ : 내가 만든 객체 + 계정이 권한을 부여해준 객체

DBA_ : DB 전체 객체

```sql
SELECT table_name, comments
FROM dictionary
ORDER BY table_name;

-- 내가 소유한 테이블 목록
SELECT TABLE_name FROM user_tables;
-- 특정 테이블의 컬럼 정보 및 타입 조회
SELECT column_name, data_type, data_length, nullable
FROM user_tab_columns
WHERE table_name='DEPT';
-- 내가 만든 제약 조건 조회
SELECT CONSTRAINT_name, CONSTRAINT_type, table_name
FROM user_constraints;
-- 생성한 인덱스 목록 조회
SELECT index_name, TABLE_name
FROM user_indexes;
```

뷰 (view)

실제 테이블에 저장된 데이터를 뷰를 통해서 본다. 

데이터를 실제로 저장하는 것은 아니다.

select 문을 저장 

테이블처럼 사용 → from 뷰 : 뷰에 저장된 select문 수행 결과

보안, 복잡한 쿼리문 → 뷰에 저장

dba 권한을 가진 계정에서 

cmd에서

> sqlplus sys/비밀번호 as sysdaba

> grant create view to scott;

```sql
-- 뷰 생성
CREATE VIEW vw_emp_10
AS SELECT empno, ename, sal, deptno FROM emp WHERE deptno = 10;

SELECT *FROM vw_emp_10; -- 테이블처럼 사용
-- 뷰 정보를 담고 있는 딕셔너리
SELECT view_name, text FROM user_views;
-- 테이블의 직접 접근을 제한하고 
-- 복잡한 질의를 막는 용도
```

create [or replace] [force | noforce] view 이름 as select 문 [with check option] [with read only];

or replace : 없으면 새로운 뷰를 만들고 해당 이름이 있으면 변경

force : 기존 테이블의 존재 여부와 상관 없이 뷰 생성

with check option : 해당 뷰를 통해 볼 수 있는 범위 내에서 update/insert 가능

with read only : 해당 뷰는 select만 가능 (i/u/d 할 수 없음)

단순 뷰 - 기반 테이블의 수 1개. i/u/d 가능

복합 뷰 - 기반 테이블 수 여러개 (join)

drop view 뷰;

```sql
-- 단순뷰에 대한 데이터 조작 가능
INSERT INTO vw_emp_10
VALUES (8000, 'kim', 7000,10);
SELECT * FROM vw_emp_10;
SELECT *FROM emp;

INSERT INTO vw_emp_10(empno, ename, sal, deptno, hiredate) values(8001, 'oracle', 700,10, sysdate) --error
-- 컬럼 별칭 지정
CREATE OR REPLACE VIEW vw_emp(사원번호, 사원명, 급여, 부서번호) AS SELECT empno, ename, sal, deptno FROM emp;
SELECT *FROM vw_emp WHERE detpno = 10;

-- 이름 : vw_sal
-- 부서별 총 급여 합계와 평균을 구하는 뷰
CREATE OR REPLACE VIEW vw_sal
AS 
SELECT deptno, sum(sal), avg(sal)
FROM emp
GROUP BY deptno;

-- 함수 사용시 별칭 지정
-- 그룹 지정시 i/u/d 못함
--vw_dept_emp
-- 부서명, 근무지, 사번, 사원명, 급여를 보여주는 뷰
CREATE OR REPLACE VIEW vw_dept_emp
AS 
SELECT dname, loc, empno, ename, sal
FROM emp e INNER JOIN dept d ON e.deptno = d.deptno;

SELECT *FROM vw_dept_emp;

CREATE OR REPLACE VIEW vw_chk20
AS SELECT empno, ename, sal, comm, deptno FROM EMP
WHERE deptno  = 20 WITH CHECK OPTION ;
-- 뷰 생성시 조건으로 지정한 컬럼 값 변경 못하게!!
UPDATE vw_chk20 SET deptno = 10
WHERE sal >= 5000;

SELECT *FROM emp;
-- 30번 부서의 소속 사원 이름과 입사일 부서명을 출력하는 뷰 vw_dept30
CREATE OR REPLACE VIEW vw_dept30
AS SELECT ename, hiredate, dname
FROM emp e
JOIN dept d ON e.deptno=d.deptno WHERE e.deptno = 30;

SELECT *FROM vw_dept30;
-- 부서별 최대 급여 정보를 가지는 뷰 vw_max_sal
CREATE OR REPLACE VIEW vw_max_sal
AS SELECT deptno, max(sal) AS max_sal
FROM emp GROUP BY deptno;

SELECT *FROM vw_max_sal;
-- 고객이름, 도서이름, 주문 날짜를 보여주는 뷰 vw_orders
-- 뷰를 사용해 김연아 고객의 주문 내역만 출력
CREATE OR REPLACE VIEW vw_orders
AS SELECT name, bookname, orderdate
FROM customer NATURAL JOIN orders NATURAL JOIN book;

SELECT *FROM vw_orders WHERE name LIKE '김연아';
```

시퀀스

순차적으로 증가, 또는 감소하는 유일한 숫자값을 생성해주는 객체. 

insert 하다 실패해도 증가

테이블 여러개가 공유 가

pk의 일련번호 생성용으로 활용

NEXTVAL : 다음 번호를 생성 및 반환

CURRVAL : 현재 세션에서 가장 최근에 생성된 시퀀스 값 반환. 세션에서 NEXTVAL를 최소 1번 이상 실행한 후 사용 가능

대리키

시스템에서 임의로 생성해주는 숫자, 문자열로 식별자 지정. 일련번호

**create** **sequence** 시퀀스명
[**start** **with** 숫자] -- 시작 번호(기본값 : 1 )
[**increment** **by** 숫자] -- 증가값 (기본값 : 1)
[**maxvalue** 숫자 | NOMAXVALUE] -- 최댓값
[**minvalue** 숫자 | NOMINVALUE] -- 최솟값
[**CYCLE** | NOCYCLE] -- 최댓값 달성시 시작값부터 다시 순환
[CACHE 숫자 | NOCACHE] -- 번호를 미리 캐시에 저장해둘 갯수(기본값 20)

create sequence board_id
start with 1
increment by 1
nocycle 
cache 20;

```sql
-- 시작 1, 1씩 증가, 최댓값이 100000인 시퀀스 emp_seq
CREATE SEQUENCE emp_seq 
START WITH 1
INCREMENT BY 1
MAXVALUE 100000;

SELECT sequence_name, min_value, max_value, increment_by, cycle_flag, cache_size, last_number
FROM user_sequences;

DELETE FROM emp WHERE empno = 8000;

DROP TABLE emp01 purge;
CREATE TABLE emp01(
empno NUMBER PRIMARY KEY,
ename varchar2(10),
hiredate DATE DEFAULT trunc(sysdate) 
);
SELECT *FROM emp01;
-- 다음 번호 가져오기
SELECT emp_seq.nextval FROM dual; -- 1
SELECT emp_seq.nextval FROM dual; -- 2
-- 현재 번호 확인하기
SELECT emp_seq.currval FROM dual;

INSERT INTO emp01(empno, ename) VALUES (emp_seq.nextval, 'scott');
INSERT INTO emp01(empno, ename) VALUES (emp_seq.nextval, 'james');
INSERT INTO emp01(empno, ename) VALUES (emp_seq.nextval, 'adams');

SELECT *FROM emp01;

-- 10부터 10씩 증가하면서 최대 30까지의 값을 가지는 시퀀스 dep_seq
CREATE SEQUENCE dept_seq
START WITH 10
INCREMENT BY 10
MAXVALUE 30;

CREATE TABLE dept03(
deptno number(2) PRIMARY KEY,
dname varchar2(50),
loc varchar2(50));

-- 10, 'IT1팀', '서울'
-- 20, 'IT2팀', '제주'
-- 30, 'IT3팀', '판교'
-- 40, 'IT4팀', '뉴욕'
INSERT INTO dept03(deptno, dname, loc) VALUES (dept_seq.nextval, 'IT1팀', '서울');
INSERT INTO dept03(deptno, dname, loc) VALUES (dept_seq.nextval, 'IT2팀', '제주');
INSERT INTO dept03(deptno, dname, loc) VALUES (dept_seq.nextval, 'IT3팀', '판교');
INSERT INTO dept03(deptno, dname, loc) VALUES (dept_seq.nextval, 'IT4팀', '뉴욕');
SELECT *FROM dept03;

-- 시퀀스 수정
ALTER SEQUENCE dept_seq
MAXVALUE 100000;

DROP SEQUENCE dept_seq;
```

인덱스

데이터 검색 성능 향상을 위해 테이블 열에 사용하는 객체

데이터를 쉽고 빠르게 찾을 수 있도록 만든 구조

해당 컬럼의 값과 데이터의 실제 저장 위치(rowid)를 정렬하여 보관

데이터의 수정, 삭제가 발생하면 인덱스의 재구성이 필요
→ 변경이 자주 발생하지 않는 컬럼을 사용

where절에 자주 사용되는 컬럼으로 인덱스 만들기

```sql
-- CREATE INDEX 이름 ON 테이블 (컬럼 ASC|DESC, 컬럼, ...); 
SELECT *FROM emp WHERE sal > 2000;
CREATE INDEX idx_emp_sal ON emp(sal); -- sal를 
DROP INDEX idx_emp_sal;

SELECT * FROM user_indexes;
SELECT * FROM user_ind_columns;

CREATE INDEX idx_book ON book(publisher, price);
SELECT * FROM book WHERE PUBLISHER  LIKE '대한%' AND price > 20000;
-- 인덱스 재구성(인덱스를 처음부터 다시 조회해서 새로 생성)
ALTER INDEX idx_book rebuild;

DROP INDEX idx_book;
```

동의어 (Synonym)

데이터베이스 객체(테이블, 뷰 등)에 붙이는 별칭

객체의 소유권

객체를 생성한 계정이 가지고 있음 

다른 계정이 사용하고 싶다면 접근 권한을 받아야 함

계정명.테이블명 → 동의어

private : 특정 계정에서만 사용 가능

public : 모든 사용자가 공유하는 시노님

select synonym_name, table_owner, table_name from user_synonyms;

외부에 있는 객체를 사용하고 싶은 계정에서 시노님 생성
단, 대상 객체에 접근할 수 있는 권한을 받아야함.

```sql
-- create synonym 별칭 FOR 객체;
CREATE synonym e FOR emp;
SELECT * FROM e;

CREATE public synonym pub_b FOR book;
SELECT * FROM pub_b;

DROP synonym e;
DROP synonym pub_b; -- 권한 불충분, dba계정(sys.system)에서 삭제
```

**보안**

- **계정 생성**
    - CDB : PDB들을 담고 관리하는 최상위 데이터베이스
    sys, system 계정을 가지고 있음
    - PDB : 각각의 독립된 데이터베이스
    - c## 계정명 : cdb와 pdb를 구분하기 위해서 이름 앞에 c##를 붙임 
    c## 계정들 : 관리자가 필요에 의해 새로 만든 공통 관리 계정들create user c##orclstudy identified by oracle;
    - user(계정) : DB에 접속할 수 있는 로그인 주체, 객체를 가지고 있는 소유자 공통 계정 만들기 → sys계정 접속(CDB)
    create user c##계정 identified by 비밀번호;
- **권한**
    - **시스템 권한**
        
        CREATE SESSION: 데이터베이스에 접속할 수 있는 기본 권한
        
        CREATE TABLE / CREATE VIEW / CREATE SEQUENCE: 본인 스키마에 객체를 생성할 수 있는 권한
        
        CREATE ANY TABLE: 다른 계정의 스키마에 테이블을 생성할 수 있는 권한 (ANY 키워드가 붙으면 전체 스키마 대상)
        
        DROP ANY TABLE / ALTER ANY TABLE: 다른 계정의 테이블을 삭제하거나 변경할 수 있는 권한
        
        CREATE USER / DROP USER / ALTER USER: 계정을 생성, 삭제, 수정할 수 있는 권한
        
        SYSDBA / SYSOPER: 오라클 최상위 데이터베이스 관리자 전용 시스템 권한 (DB 시작/종료, 백업/복구 등)
        
        GRANT 권한 TO 계정;
        
    - **객체 권한** : 특정 객체에 대해 접근하거나 조작할 수 있는 기능
        
        테이블/뷰
        SELECT: 데이터 조회 권한
        INSERT: 데이터 삽입 권한
        UPDATE: 데이터 수정 권한 (특정 컬럼만 지정하여 부여 가능)
        DELETE: 데이터 삭제 권한
        ALTER: 테이블 구조 변경 권한
        INDEX: 테이블에 인덱스를 생성할 수 있는 권한
        
        시퀀스 대상
        ALTER
        SELECT (시퀀스 NEXTVAL 사용 권한)
        
        프로시저 / 함수 / 패키지 대상
        EXECUTE (프로그램 실행 권한)
        
        GRANT 권한 ON 계정.객체명 TO 계정;
        
- **롤(role) : 여러 권한을 묶어둔 집합**
    - **이미 만들어져 있는 롤**
        
        CONNECT: CREATE SESSION 등 DB 접속에 필요한 최소 권한 모음 (12c 이후 단순화됨)
        RESOURCE: CREATE TABLE, CREATE SEQUENCE, CREATE PROCEDURE 등 개발에 필요한 객체 생성 권한 모음
        DBA: 모든 시스템 권한을 포함한 데이터베이스 관리자 롤
        
    - **직접 롤을 정의할 수 있음**
        
        CREATE ROLE 롤이름;
        GRANT 롤, 권한, CREATE VIEW, CONNECT
        TO 롤이름;
        
    
    GRANT 롤 TO 계정;
    
    1. 롤 생성
    2. 롤 권한 부여
    3. 사용자에게 롤 부여
    
    1, 3번 작업은 DBA에서
    2번이 객체 권한이라면 객체를 소유한 계정에서 부여
    

```sql
SELECT USER FROM dual;

ALTER SESSION SET "_oracle_script" = TRUE;

CREATE USER orclstudy IDENTIFIED BY oracle;

GRANT CREATE SESSION TO orclstudy; -- 권한 부여

ALTER USER ORCLSTUDY IDENTIFIED BY ORCL; -- 비번 변경

DROP USER ORCLSTUDY CASCADE; -- 참조하고 있는 테이블이 있는 계정이라면 FK조건까지 같이 삭제
```

```sql
CREATE USER ORCLSTUDY
IDENTIFIED BY ORACLE
DEFAULT TABLESPACE USERS 
QUOTA UNLIMITED ON USERS;
-- USERS  라는 테이블 스페이스를 사용하고 용량 제한 없이 무제한으로 저장.
```

---

```sql
-- system 계정에서 작업
SELECT USER FROM dual;
-- 권한 부여
GRANT RESOURCE, CREATE SESSION, CREATE TABLE TO ORCLSTUDY;
-- 권한 회수
REVOKE resource, CREATE TABLE FROM ORCLSTUDY;
```

```sql
-- ORCLSTUDY 계정에서 작업
CREATE TABLE temp1(
COL1 varchar2(20),
COL2 varchar2(20)
);
INSERT INTO temp1 VALUES ('USER', 'GRANT_TEST');

SELECT *FROM temp1;
```

권한 회수 후 create table

![image.png](image.png)

---

```sql
-- SCOTT 계정
SELECT USER FROM dual;
-- 테이블을 만들고
-- ORCLSTUDY한테 select, insert 권한 주기
CREATE TABLE temp1(
co1 varchar2(20),
co2 varchar2(20)
);

GRANT SELECT, INSERT ON temp1 TO orclstudy;
SELECT *FROM temp1;

-- 객체 권한을 준 곳에서 권한을 회수할 수 있음
REVOKE INSERT ON temp1 FROM orclstudy;
```

```sql
-- ORCLSTUDY 계정
SELECT * FROM SCOTT.temp1;
INSERT INTO SCOTT.temp1 VALUES ('TEST', 'ORCL에서 작성')
```

---

```sql
-- system
-- 시노님 생성 권한  부여
GRANT CREATE synonym TO ORCLSTUDY;
```

```sql
-- scott
-- ORCLSTUDY에 book 테이블을 select할 수 있는 권한 부여
GRANT SELECT ON book TO orclstudy;
```

```sql
-- ORCLSTUDY
-- SCOTT.book에 동의어 bo지정
-- book테이블 select
SELECT *FROM SCOTT.book;
CREATE synonym bo FOR SCOTT.book;
SELECT *FROM bo;
```

---

```sql
-- system
CREATE ROLE ROLESTUDY;
GRANT CONNECT, resource, CREATE VIEW, CREATE synonym TO ROLESTUDY;

-- SCOTT
GRANT SELECT, insert ON dept  to ROLESTUDY;

-- system
GRANT ROLESTUDY TO ORCLSTUDY;

-- ORCLSTUDY
SELECT role, privilege, admin_option
FROM role_sys_privs
WHERE role = 'ROLESTUDY'; -- 롤 시스템 권한 확인
SELECT role, owner, table_name, column_name, privilege
FROM role_tab_privs
WHERE role = 'ROLESTUDY'; -- 롤 객체 권한 확인

SELECT * FROM scott.dept;
```