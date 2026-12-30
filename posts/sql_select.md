---
title: "select"
date: "2026-12-30"
category: "SQL"
tag: "DB"
---

RDBMS

정형 데이터(테이블)을 저장
구조가 엄격함
테이블과 테이블 간의 관계를 맺어 데이터를 관리한다.
데이터의 일관성 및 정밀성이 최우선인 경우(결제, 금융, …)
데이터 구조가 명확하고 쉽게 바뀌지 않는 경우

Nosql

비정형 데이터를 저장
대용량 데이터, 초당 처리량이 많은 경우(SNS, 실시간 로그 처리 등)
빠른 읽기/쓰기 속도가 중요하고 데이터 확장성이 핵심인 경우

CRUD

Create : 새로운 데이터를 생성, 삽입 (insert)
Read : 기존 데이터를 조회, 읽기, 검색 (select)
Update : 기존 데이터를 수정/갱신 (update)
Delete : 기존 데이터를 삭제 (delete)

데이터 저장 공간 → 테이블
테이블의 구조(어떤 컬럼이 있는지, 컬럼의 타입은 무엇인지 등) → 스키마
테이블의 항목 → 컬럼
저장된 데이터 한줄 → 레코드
같은 줄에 있는 데이터는 연관된 데이터

query : 데이터베이스나 검색엔진 등에 원하는 정보를 보여달라고 요청하는 것
select : 검색(원본데이터 변하지 않음)

구조
select (컬럼명 | *모든 컬럼)
from 테이블
where 컬럼 조건
group by 컬럼명
having 그룹 조건
order by 정렬할 컬럼명 (ASC : 오름차순, DESC : 내림차순)
모든 레코드, 컬럼 가져오기
select * from 테이블 ;

모든 레코드, 특정 컬럼만 꺼내오기
select 컬럼명, 컬럼명 from 테이블;

중복값 제거하고 가져오기
select distinct 컬럼명, … from 테이블;

별칭(alias)으로 꺼내오기
select 컬럼명 as “별 칭” from 테이블;

select 컬럼명 별칭 from 테이블;

select 컬럼명 as 별칭 from 테이블 t별칭;

연산 후 출력
select 숫자형 컬럼(연산) from 테이블;

```sql
-- 실행 줄에 커서 두고 ctrl + 엔터
-- ctrl _ shift + f : 정렬
-- Alt + x : 모든 쿼리문 순서대로 실행
-- sql은 대소문자 구분 X 
SELECT * FROM emp;
SELECT * FROM dept;
SELECT * FROM SALGRADE;
SELECT dname FROM dept;
SELECT deptno, dname FROM dept;

-- EMP테이블에서 사원번호, 사원이름, 사원 급여를 출력하세요
SELECT empno, ename, sal FROM emp;

-- distinct : 중복 데이터 제거
SELECT DISTINCT deptno FROM emp;
-- distinct 컬럼, 컬럼 -> 컬럼들의 값을 합쳐서 중복 제외
SELECT DISTINCT deptno, job FROM emp;
-- all : distinct의 반대. 안적어도 똑같은 작업
SELECT ALL deptno, job FROM emp;

-- select 연산식, 함수(), 컬럼명, *
SELECT ename, sal*12 FROM emp;
-- select 컬럼명 as 별칭 (as 생략 가능)
SELECT ename AS "사원 이름", sal*12 AS "연봉" FROM emp;

```

조건에 맞는 레코드만 출력

where : 모든 줄마다 조건 수행 → 실행 결과가 True라면 남기고 False면 버림

select 컬럼명 from 테이블 where 컬럼조건

- 비교연산자 
= : 같다
<>, !=, ^= : 같지 않다
<, >, <=, >= : 비교연산
- 논리연산자
and : 모든 조건이 True일 때만 현재 레코드를 남김
or : 조건중 하나라도 True면 현재 레코드 남김
and와 or이 같이 있다면 and 먼저 수행
- 범위 연산자
- between A and B : A부터 B까지 범위 내에 속해있으면 True

- in : 동일한 컬럼이 여러개의 값 중 하나와 일치하면 True
컬럼 in (값, 값, 값)

- like : 문자열 패턴을 비교해 조건에 맞는 데이터 검색 
검색, 특정 단어로 시작/끝나는 데이터를 찾을때 사용
와일드 카드 
% : 0개 이상의 모든 문자(글자수 제한 없음
where name like ‘김솔데’ → name이 ‘김솔데’
where name like ‘김%’ → ‘김’으로 시작하는 모든 문자열
where name like ‘%데’ → ‘데’로 끝나는 모든 문자열
where name like ‘김%데’ → ‘김’으로 시작하고 ‘데’로 끝나는 모든 문자열
where name like ‘%솔%’ → ‘솔’을 포함하는 모든 문자열
_ : 1개 이상의 모든 문자(자릿수가 지정되어 있을 시 사용)
where name like ‘김_데’ → ‘김’과 ‘데’ 사이에 무조건 1글자가 포함되는 문자
where name like ‘김__’ → ‘김’으로 시작하는 3글자 문자

NULL : 없는 값, 미확정, 알 수 없는 값, 연산, 할당, 비교 불가능
- is null / is not null : 컬럼이 가지고 있는 값이 NULL인지 아닌지 구분

```sql
-- 고정 문자열 출력
SELECT 'oracle' AS 회사, dname, loc FROM dept;

-- 부서번호가 30번인 부서의 정보를 출력하세요
SELECT * FROM dept WHERE deptno = 30;

-- 급여가 3000 이상인 사원정보 중 사원 번호, 사원 이름, 급여를 출력하세요
SELECT empno, ename, sal FROM  emp WHERE sal >= 3000;

-- 부서번호가 10번인 사원의 모든 정보 출력
-- 급여가 2000미만인 사원의 사번, 이름, 급여, 입사일을 출력하세요
SELECT * FROM emp WHERE deptno = 10;
SELECT empno, ename, sal, HIREDATE FROM emp WHERE sal < 2000;

-- 문자 데이터는 반드시 ''안에 표시, 대소문자 구분
-- 이름이 'SCOTT'인 사원의 사번, 이름, 급여 출력
SELECT empno, ename, sal FROM emp WHERE ename = 'SCOTT'

-- 날짜 데이터
-- ''안에 표시. 년/월/일 | 년-월-일 | 년월일 형식으로 기술한다.
-- 85년 이후에 입사한 사원의 이름과 입사일을 출력
SELECT * FROM emp WHERE HIREDATE >= '19850101';

-- 10번 부서의 'MANAGER'인 사원의 이름, 직급, 부서번호 출력
SELECT ename, job, deptno FROM emp WHERE deptno = 10 AND job = 'MANAGER';
-- 10번 부서에 속해있거나 직급이 'MANAGER'인 사원의 이름, 직급, 부서번호 출력
SELECT * FROM emp WHERE deptno = 10 OR deptno = 20 AND sal >= 2000;

-- 20번 부서에서 급여가 2000이상 + 10번 부서
SELECT * FROM emp WHERE deptno = 10 OR deptno = 20 AND sal >= 2000 ORDER BY deptno;
SELECT * FROM emp WHERE (deptno = 10 OR deptno = 20) AND sal >= 2000 ORDER BY deptno;

-- 사원번호가 7844이거나 7654이거나 7521인 사원의 사번과 이름 출력
SELECT empno, ename FROM emp WHERE empno = 7844 OR empno = 7654 OR empno = 7521;

-- not 반대되는 논리값
-- 부서 번호가 10번이 아닌 사원
SELECT *FROM emp WHERE deptno != 10;
SELECT *FROM emp WHERE NOT deptno = 10;

-- 급여가 1500 ~ 2500 사이인 사원의 사번, 이름, 급여 출력
SELECT empno, ename, sal FROM emp WHERE sal BETWEEN 1500 AND 2500; 
-- 입사년도가 87년도인 사원의 이름, 입사일 출력
SELECT ename, HIREDATE FROM emp WHERE HIREDATE BETWEEN '870101' AND '871231';

-- 사원번호가 7844이거나 7654이거나 7521인 사원의 사번과 이름 출력
SELECT empno, ename FROM emp WHERE empno IN (7844, 7654, 7521, 1999);
SELECT empno, ename FROM emp WHERE empno NOT IN (7844, 7654, 7521, 1999);

-- 이름이 K로 시작하는 사원의 사번 이름 출력
SELECT empno, ename FROM emp WHERE ename LIKE 'K%';
-- 이름이 K를 포함하는 사원의 사번 이름 출력
SELECT empno, ename FROM emp WHERE ename LIKE '%K%';
-- 이름이 K로 끝나는 사원의 사번 이름 출력
SELECT empno, ename FROM emp WHERE ename LIKE '%K';
-- 이름의 두번쨰 글자가 A인 사원의 사번, 이름 출력
SELECT empno, ename FROM emp WHERE ename LIKE '_A%';
-- 이름에 A가 포함되지 않은 사원의 사번, 이름 출력
SELECT empno, ename FROM emp WHERE ename NOT LIKE '%A%';

-- comm을 받지 않는 사원
SELECT empno, ename, comm FROM emp WHERE comm = NULL; -- 아무것도 안나옴
SELECT NULL+100 FROM dual; -- dual 가상 테이블용, NULL 연산 X
SELECT empno, ename, comm FROM emp WHERE comm is NULL;
SELECT empno, ename, comm FROM emp WHERE comm is NOT NULL;

SELECT * FROM dept WHERE 1 = 0; -- false
SELECT * FROM dept WHERE 1 = 1; -- true
```

ORDER BY

```sql
-- order by : 행을 정렬하는데 사용

-- 사번을 기준으로 오름차순 정렬
SELECT * FROM emp ORDER BY empno;
-- 내림차순 정렬
SELECT * FROM emp ORDER BY empno DESC;

-- 사원의 사번, 이름, 급여를 급여가 높은 순서대로 출력하세요
SELECT empno, ename, sal FROM emp ORDER BY sal DESC;

-- 부서 번호대로 오름차순 정렬 후 같은 부서 내에서는 이름 순으로 정렬하세요
SELECT * FROM emp ORDER BY deptno ASC, ename DESC; 

-- 중복 제거하게 되면 select 절에 없는 컬럼 정보가 유지되지 않음 -> order by 사용X
-- select distinct deptno from emp order by sal;

SELECT ename, sal*12 AS 연봉 FROM emp ORDER BY 연봉 DESC;

-- order by 컬럼명
-- order by 컬럼 인덱스
SELECT * FROM dept ORDER BY 3;
```

함수

내장함수

사용자 정의 함수

단일(행) 함수

각 레코드마다 하나의 결과를 반환
6줄 -> 결과도 6개

문자 함수: UPPER (대문자 변환), LOWER, SUBSTR (문자열 자르기), LENGTH (길이 계산)
숫자 함수: ROUND (반올림), TRUNC (버림), MOD (나머지)
날짜 함수: SYSDATE (현재 날짜), MONTHS_BETWEEN (개월 수 차이)
변환 함수: TO_CHAR (문자형 변환), TO_DATE (날짜형 변환), TO_NUMBER
일반 함수: NVL (NULL 처리), DECODE / CASE (조건문)

그룹함수(집계함수, 다중행 함수)

여러 행(레코드)을 그룹화해서 하나의 결과를 반환

SUM: 합계
AVG: 평균
COUNT: 건수(행의 수)
MAX / MIN: 최댓값 / 최솟값
STDDEV / VARIANCE: 표준편차 / 분산

```sql
-- 함수
SELECT *FROM dual;
-- dual : DB에서 기본으로 제공하는 1행 1열의 더미 테이블
-- 특정 테이블 참조시 -> 해당 테이블의 레코드 수 만큼 출력
SELECT 'oracle' FROM dept;
-- 테이블 없이 단순 연산, 단일행 함수 테스트, 시스템 날짜 조회 -> 임시로 dual
SELECT sysdate FROM dual;
-- 하루는 몇초인가?
SELECT 24*60*60 FROM dual;

-- 문자 함수
SELECT 'DataBase', lower('DataBase'), UPPER('DataBase') FROM dual;
-- 영문 비교시
SELECT empno, ename FROM emp WHERE UPPER(ename) LIKE UPPER('scott');
SELECT empno, ename FROM emp WHERE upper(ename) LIKE Upper('%a%');

SELECT initcap('DATA BASE ADMIN') FROM dual;

-- 'Smith'
-- 문자 연결 concat() or ||
SELECT concat('김', '디비') AS 이름 FROM dual;
SELECT '김' || '디비' || '짱' AS 이름 FROM dual;

SELECT ename || '(' || job || ')' AS "이름(직책)" FROM emp;

-- 문자열 길이 length()
SELECT deptno, ename, Lenght(ename) FROM emp;
-- 사원 중 이름이 4글자인 사원의 이름을 소문자로 출력
SELECT lower(ename) AS 이름 FROM emp WHERE length(ename) = 4;

SELECT * FROM book;
SELECT bookname, length(bookname), lengthb(bookname) FROM book;

-- 문자열 추출 substr()
SELECT substr('DataBase', 1, 3), substr('DataBase', 5), substr('DataBase', -4, 3) FROM dual;

-- 20번 부서 사원들의 사번, 이름, 입사일, 입사 년도 출력
SELECT * FROM EMP;
SELECT empno, ename, hiredate, SUBSTR(hiredate,1,2) AS hireyear FROM emp;

SELECT job, 
substr(job, -LENGTH(job)), 
substr(job, -LENGTH(job), 2),
substr(job, -3)
FROM emp;

-- instr : 문자의 인덱스 번호 반환
-- instr(찾을 대상 문자열, 찾을 문자, 시작 번호, 몇번째로 발견되는 문자의 위치를 반환할지)
SELECT instr('DataBase', 'a') AS instr1,
instr('DataBase', 'a', 3) AS instr2,
instr('DataBase', 'a', 3, 2) AS instr3,
instr('DataBase', 'ZZZ') AS instr4 FROM dual;

-- 이름에 'S'가 포함된 사원의 이름을 출력
SELECT ename FROM emp WHERE instr(ename, 'S') > 0;
-- where ename like upper('%s%');

SELECT '010-1234-1234', 
replace('010-1234-1234', '-',':::'), 
replace('010-1234-1234','-')
FROM dual;

-- 특정 기호로 빈자리 채우기
-- LPAD(left padding)
-- RPAD(right padding)
SELECT ename, LPAD(ename,10,'$'), RPAD(ename,10,'$') FROM emp;

-- trim 특정 문자(공백) 잘라내는 함수
-- trim(문자열) : 앞뒤 공백 제거
-- trim(leading from 문자열) : 앞에 있는 공백 제거
-- trim(trailing from 문자열) : 뒤에 있는 공백 제거
-- trim('문자열' from 문자열) : 앞뒤에 '문자열' 제거
SELECT 
trim('		A B C D		'),
trim(LEADING FROM '		ABCD		'),
trim(TRAILING FROM '		ABCD		'),
trim('A' FROM 'ABCD'),
trim('D' FROM 'ABCD'),
trim(LEADING 'A' FROM 'AAbc'),
trim(TRAILING 'c' FROM 'AAbc')
FROM dual;

-- 숫자 함수
--숫자형 데이터를 받아서 숫자값을 반환
SELECT ABS(-15) FROM DUAL; 
SELECT FLOOR(34.5678) FROM DUAL;
SELECT ROUND(12.345, 2), ROUND(34.567, 0), ROUND(56.789), ROUND(78.901, -1) FROM DUAL; 
SELECT TRUNC(12.345, 2), TRUNC(34.567, 0), TRUNC(56.789), TRUNC(78.901, -1) 
FROM DUAL; 
SELECT MOD (34, 2), MOD (34, 5), MOD (34, 7) FROM DUAL; -- MOD(값1, 값2) : 값1을 값2로 나눈 나머지

-- 사번이 짝수인 사원의 사번과 이름 출력
SELECT * FROM emp;
SELECT empno, ename FROM emp WHERE mod(empno, 2) = 0;
-- 사번을 기준으로 3개 조 만들기
SELECT mod(empno,3) AS 조, empno, ename FROM emp ORDER BY 조;

-- 날짜 함수
SELECT sysdate 지금, sysdate -1 어제, sysdate+1 내일 FROM dual;
-- 10번 부서 사원이 입사한 날부터 며칠이 지났는지 근무 일수 출력
SELECT sysdate-hiredate 근무일수 FROM emp WHERE deptno = 10;

SELECT MONTHS_BETWEEN(sysdate, hiredate) FROM emp;
SELECT sysdate, ADD_MONTHS(sysdate,3) AS "3개월 후" FROM dual;
-- NEXT_DAY(기준 날짜, 요일) : 일요일->1, 월요일->2, ... 토요일->7
SELECT sysdate, NEXT_DAY(sysdate, '수요일') FROM dual;

SELECT sysdate, LAST_DAY(sysdate) FROM dual;

---------

SELECT SYSDATE,
       ROUND(SYSDATE, 'CC') AS FORMAT_CC,
       ROUND(SYSDATE, 'YYYY') AS FORMAT_YYYY,
       ROUND(SYSDATE, 'Q') AS FORMAT_Q,
       ROUND(SYSDATE, 'DDD') AS FORMAT_DDD,
       ROUND(SYSDATE, 'HH') AS FORMAT_HH
  FROM DUAL;

-- 실습 6-30
SELECT SYSDATE,
       TRUNC(SYSDATE, 'CC') AS FORMAT_CC,
       TRUNC(SYSDATE, 'YYYY') AS FORMAT_YYYY,
       TRUNC(SYSDATE, 'Q') AS FORMAT_Q,
       TRUNC(SYSDATE, 'DDD') AS FORMAT_DDD,
       TRUNC(SYSDATE, 'HH') AS FORMAT_HH
  FROM DUAL;
```

```sql
-- 타입 변환
SELECT empno, ename, empno + '1000' -- 자동 형변환
FROM emp 
WHERE ename = 'SCOTT'

SELECT empno, ename, empno + '1,000' -- 자동변환X
FROM EMP
WHERE ename = 'SCOTT'

-- to_number('숫자로 바꿀 문자열', '포멧 형식')
SELECT TO_number('11,300', '999,999'), TO_number('11.300', '999.999') FROM dual;

-- date - str(varchar2)
-- SELECT sysdate - '2026/08/04' FROM dual;

SELECT sysdate - TO_date('2026/08/04', 'YYYY/MM/DD') FROM dual;

SELECT TO_DATE('49/12/10', 'YY/MM/DD') AS YY_YEAR_49, --YY : 현재 년도의 앞 두자리를 붙여준다.
       TO_DATE('49/12/10', 'RR/MM/DD') AS RR_YEAR_49, -- RR : 0 ~ 49는 현재 년도(2000년대)
       TO_DATE('50/12/10', 'YY/MM/DD') AS YY_YEAR_50,
       TO_DATE('50/12/10', 'RR/MM/DD') AS RR_YEAR_50, -- RR : 50 ~ 99는 이전 세기(1900년대)
       TO_DATE('51/12/10', 'YY/MM/DD') AS YY_YEAR_51,
       TO_DATE('51/12/10', 'RR/MM/DD') AS RR_YEAR_51
  FROM DUAL;

-- 1981년 06월 01일 이후 입사한 사원의 이름과 입사일 출력
SELECT ename, hiredate
FROM emp
WHERE hiredate >= TO_DATE('1981/06/01', 'YYYY/MM/DD');
-- 오라클 포맷 기호에 한글 적용시 ""로 감싸 줘야 포맷 오류가 발생하지 않음
SELECT ename, hiredate 
FROM emp 
WHERE TO_DATE('1981년 06월 01일','YYYY"년"MM"월"DD"일"') <  HIREDATE;

-- 주요 날짜 포맷 기호
-- to_char() 숫자나 날짜를 지정한 형식으로 포맷해 문자로 변환
SELECT to_char(sysdate, 'YY/MON/DD HH24:MI:SS DAY' ) FROM dual;
ALTER SESSION SET NLS_LANGUAGE = AMERICAN;
ALTER SESSION SET NLS_LANGUAGE = KOREAN;

-- 날짜값 중 특정 값만 뽑아야 하는 경우
SELECT SYSDATE,
       TO_CHAR(SYSDATE, 'MM') AS MM,
       TO_CHAR(SYSDATE, 'MON') AS MON,
       TO_CHAR(SYSDATE, 'MONTH') AS MONTH,
       TO_CHAR(SYSDATE, 'DD') AS DD,
       TO_CHAR(SYSDATE, 'DY') AS DY,
       TO_CHAR(SYSDATE, 'DAY') AS DAY
  FROM DUAL;

SELECT SYSDATE,
       TO_CHAR(SYSDATE, 'MM') AS MM,
       TO_CHAR(SYSDATE, 'MON', 'NLS_DATE_LANGUAGE = KOREAN' ) AS MON_KOR,
       TO_CHAR(SYSDATE, 'MON', 'NLS_DATE_LANGUAGE = JAPANESE') AS MON_JPN,
       TO_CHAR(SYSDATE, 'MON', 'NLS_DATE_LANGUAGE = ENGLISH' ) AS MON_ENG,
       TO_CHAR(SYSDATE, 'MONTH', 'NLS_DATE_LANGUAGE = KOREAN' ) AS MONTH_KOR,
       TO_CHAR(SYSDATE, 'MONTH', 'NLS_DATE_LANGUAGE = JAPANESE') AS MONTH_JPN,
       TO_CHAR(SYSDATE, 'MONTH', 'NLS_DATE_LANGUAGE = ENGLISH' ) AS MONTH_ENG
  FROM DUAL;

```

```sql
-- null

-- 모든 직원의 사번, 이름, 급여, 연봉을 출력한다.
SELECT empno, ename, sal, comm, sal*12+comm AS 연봉 FROM emp ORDER BY JOB;

-- nvl(컬럼, null인 경우 대체값)
SELECT empno, ename, sal, comm, sal*12+nvl(comm, 0) AS 연봉 FROM emp ORDER BY JOB;

-- nvl2(컬럼, null이 아닐때 값, null일때 대체값)
SELECT empno, ename, sal, comm, sal*12+nvl2(comm, 0, 1) FROM emp ORDER BY JOB;

-- 실습 6-47
SELECT EMPNO, ENAME, JOB, SAL,
       DECODE(JOB,
              'MANAGER' , SAL*1.1,
              'SALESMAN', SAL*1.05,
              'ANALYST' , SAL,
              SAL*1.03) AS UPSAL
  FROM EMP;

-- 실습 6-48
SELECT EMPNO, ENAME, JOB, SAL,
       CASE JOB
          WHEN 'MANAGER' THEN SAL*1.1
          WHEN 'SALESMAN' THEN SAL*1.05
          WHEN 'ANALYST' THEN SAL
          ELSE SAL*1.03
       END AS UPSAL
  FROM EMP;

-- 실습 6-49
SELECT EMPNO, ENAME, COMM,
       CASE
          WHEN COMM IS NULL THEN '해당사항 없음'
          WHEN COMM = 0 THEN '수당없음'
          WHEN COMM > 0 THEN '수당 : ' || COMM
       END AS COMM_TEXT
  FROM EMP;

-- 그룹 함수
-- 따로 그룹을 지정하지 않으면 하나의 테이블이 그룹
SELECT sum(sal), avg(sal), min(sal), max(sal) FROM emp;
SELECT sum(comm) FROM emp; -- null값은 제외하고 연산

SELECT count(*) FROM emp; -- 레코드 수
SELECT count(comm) FROM emp; --해당 컬럼이 가지고 있는 값의 수(null제외)
SELECT count(job), count(DISTINCT job) FROM emp;
-- 일반컬럼과 그룹함수는 같이 사용X
SELECT empno, sum(sal) FROM emp;

-- group by : 특정 컬럼의 값을 기준으로 테이블을 그룹별로 나눔
-- 같은 값을 가지고 있는 레코드끼리 묶어준다.
-- 같은 부서 사람들끼리 묶어서 각 부서별 급여 합계, 급여 평균을 출력하세요
SELECT sum(sal), avg(sal) FROM emp GROUP BY deptno;
-- group by 사용시
-- select 절에는 그룹함수, group 조건 컬럼만 사용 가능
SELECT ename, job FROM emp GROUP BY deptno; -- error
SELECT deptno, sum(sal), avg(sal) FROM emp GROUP BY deptno;

SELECT deptno, job, sum(sal), avg(sal) 
FROM emp 
GROUP BY deptno, JOB 
ORDER BY deptno, job;

-- 부서별로 사원의 수와 커미션을 받는 사원 수를 카운트해서 출력
SELECT deptno, count(*) "사원의 수", count(comm) "커미션을 받는 사원 수"
FROM EMP 
GROUP BY deptno;

-- having : 그룹의 조건
-- 			항상 GROUP BY와 같이 사용한다.
--			그룹함수, 그룹 조건 컬럼만 사용 가능(일반 컬럼 사용 불가)

SELECT deptno, avg(sal)
FROM EMP 
GROUP BY DEPTNO 
HAVING avg(sal) >= 2000;

SELECT deptno, job, avg(sal) 
FROM emp 
WHERE sal <= 3000 
GROUP BY deptno, job 
HAVING avg(sal) >= 2000
ORDER BY deptno, job;

SELECT * FROM emp;
```

```sql
-- 1. 부서별 부서 번호, 급여 평균, 최고 급여, 최저 급여, 사원 수 출력
SELECT deptno, trunc(avg(sal)), max(sal), min(sal) 
FROM emp 
GROUP BY deptno;
-- 2. 같은 직책에 있는 사원이 3명 이상인 직책과 인원수 출력 
SELECT job, count(job) 
FROM emp 
GROUP BY job 
HAVING count(job) >=3;
-- 3. 입사 년도를 기준으로 부서 별로 몇명씩 입사했는지
-- 입사년도, 부서번호, 인원 출력
SELECT To_char(HIREDATE, 'YYYY'), deptno, count(deptno) 
FROM emp 
GROUP BY To_char(HIREDATE,'YYYY'), deptno; 
--4. 추가 수당(comm)을 받는 사원과 받지 않는 사원 수 출력
-- 받으면    'O' :  인원수
-- 안 받으면 'X' : 인원수   형식으로 출력
SELECT nvl2(comm, 'O', 'X'), count(*) -- 그룹 키 출력(함수 연산X)
FROM emp 
GROUP BY nvl2(comm, 'O', 'X'); -- 레코드 마다 수행 -> 그룹화. 그룹 키로 사용
```