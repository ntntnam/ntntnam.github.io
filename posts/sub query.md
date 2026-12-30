---
title: "sub query"
date: "2026-12-30"
category: "SQL"
tag: "DB"
---

서브 쿼리

- sql문 안에 sql문이 들어있는 형태
- 다른 테이블에서 가져온 데이터로 현재 테이블에 있는 정보를 찾거나 가공할 때 사용
- 쿼리를 수행하는데 필요한 데이터를 내부 SQL문으로 구해서 외부 SQL문을 수행
- 보통 데이터가 대량일 때 데이터를 모두 합쳐서 연산하는 조인보다 필요한 데이터만 찾아서
공급해주는 서브쿼리가 성능이 더 좋음.
- 여러 테이블에 있는 내용을 출력해야 하는 경우 → 조인
- 값만 구해서 사용하는 경우 → 서브쿼

‘SCOTT’ 의 

```sql
SELECT dname FROM dept WHERE deptno = 
(SELECT deptno FROM emp WHERE ename = 'SCOTT');
-- 서브 쿼리는 비교 연산자 오른쪽에 적어주고, ()로 감싸준다.
-- 메인 쿼리가 실행되기 전에 한번 수행

-- 단일행 서브쿼리(수행 결과가 한 줄) - 비교연산자
-- SMITH와 같은 부서에서 근무하는 사원의 정보 출력
SELECT *FROM emp WHERE deptno = 
(SELECT deptno FROM emp WHERE ename = 'SMITH');
-- 평균 급여보다 더 많은 급여를 받는 사원의 정보 출력
SELECT *FROM emp WHERE sal >
(SELECT avg(sal) FROM emp);

-- 다중행 서브쿼리(수행 결과가 여러줄) IN ANY ALL
-- IN 여러개의 값(서브 쿼리 수행 결과) 중 하나와 일치하면 True 
-- 급여를 3000 이상 받는 사원이 속한 부서와 동일한 부서에서 일하는 사원의 정보 출력
-- = 기호 사용시 -> 단일 행 하위 질의에 2개 이상의 행이 리턴되었습니다. 오류 발생
SELECT *FROM emp WHERE deptno IN
(SELECT deptno FROM emp WHERE sal >= 3000);

-- ALL 서브 쿼리 수행 결과 -> where절 수행 : 모든 줄이 True여야 해당 레코드 남김
-- 30번 부서 사원들 중 급여를 가장 많이 받는 사원보다 더 많은 급여를 받은 사원 정보 출력
SELECT *FROM emp WHERE sal > ALL(SELECT sal FROM emp WHERE deptno = 30);

SELECT *FROM emp WHERE sal >= ALL(SELECT sal FROM emp);
SELECT *FROM emp WHERE sal = (SELECT max(sal) FROM emp);

-- ANY 
-- 30번 부서 사원 중 가장 적은 급여보다 많이 받는 사원 정보 출력
SELECT *FROM emp WHERE sal > ANY(SELECT sal FROM emp WHERE deptno = 30);

-- 가장 비싼 도서의 이름을 출력하세요
SELECT bookname FROM book WHERE price = (SELECT max(price) FROM book);
-- 도서를 구매한 적이 있는 고객의 이름을 출력하세요
SELECT name FROM CUSTOMER WHERE custid IN (SELECT CUSTID FROM orders);
-- '대한미디어' 출판사에서 도서를 구매한 고객의 이름을 출력하세요
SELECT name FROM CUSTOMER WHERE custid IN  
(SELECT CUSTID FROM orders WHERE bookid IN 
(SELECT bookid FROM book WHERE publisher = '대한미디어'));
```

스칼라 서브 쿼리

```sql
-- select절 서브 쿼리 : 스칼라 서브 쿼리
-- 메인 쿼리와 서브쿼리가 연관이 있는 경우 메인 쿼리 먼저 수행하고 행마다 서브 쿼리 수행
SELECT empno, ename, deptno,
(SELECT dname FROM dept d WHERE d.deptno = e.deptno) AS dname
FROM emp e;

-- 레코드마다 현재 레코드의 값을 가지고 서브쿼리를 수행하고 싶다 -> 상관 서브 쿼리
-- 사원명, 급여, 모든 사원의 평균 급여, 본인 급여와 전체 평균 급여의 차이를 출력하세요
-- 모든 사원의 평균 급여 -> 비상관 서브 쿼리(서브쿼리 먼저 1번 수행)
SELECT ename, sal, (SELECT trunc(avg(sal)) FROM emp) AS avg, 
sal - (SELECT trunc(avg(sal)) FROM emp) AS diff FROM emp;

-- 출판사 별로 출판사의 평균 도서 가격보다 비싼 도서를 구하시오
SELECT b1.bookname, b1.PUBLISHER FROM book b1
WHERE b1.price > (SELECT avg(b2.price) FROM book b2 WHERE b1.PUBLISHER = b2.publisher);

-- 자신이 속한 부서의 평균 급여보다 많이 받는 사원 조회
SELECT e1.ename, e1.sal FROM emp e1 WHERE e1.sal > (SELECT avg(e2.sal) FROM emp e2 WHERE e1.deptno = e2.deptno);

-- exists : 존재하면 True
-- 서브쿼리 조건에 맞는 데이터가 존재하는지 확인
-- not exists : 조건에 맞는 데이터가 존재하지 않는 경우만 조회
-- 무조건 상관 서브쿼리로 동작
-- 한번이라도 주문한 적이 있는 고객 목록 조회
SELECT * FROM CUSTOMER c WHERE EXISTS (SELECT 1 FROM orders o WHERE c.CUSTID = o.CUSTID);
SELECT * FROM CUSTOMER c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE c.CUSTID = o.CUSTID);

-- 대한민국에 거주하는 고객이 구매한 도서의 총 판매액을 출력
SELECT sum(o.SALEPRICE) FROM orders o WHERE EXISTS (SELECT 1 FROM CUSTOMER c WHERE c.CUSTID = o.CUSTID AND c.ADDRESS like '%대한민국%');
SELECT sum(SALEPRICE) FROM orders WHERE custid IN (SELECT custid FROM CUSTOMER WHERE address LIKE '%대한민국%')
```

```sql
-- 각 출판사별로 가장 가격이 비싼 도서를 구매한 주문의 주문번호, 고객명, 도서명, 출판사, 구매가격 출력
SELECT orderid, name, bookname, publisher, saleprice 
FROM CUSTOMER c JOIN orders o1 ON c.CUSTID = o1.CUSTID 
JOIN book b ON b.BOOKID = o1.bookid
WHERE (b.PUBLISHER, b.price) IN 
(SELECT PUBLISHER, max(price) FROM book GROUP BY PUBLISHER);

-- SCOTT과 같은 부서에서 근무하는 사원들의 전체 정보를 출력
-- 부서명, 근무지, 사원번호, 이름, 직책 출력
-- SCOTT은 제외하고 출력
SELECT dname, loc, empno, ename, job FROM emp e JOIN dept d ON e.deptno = d.deptno 
WHERE e.DEPTNO = (SELECT deptno FROM emp WHERE ename = 'SCOTT') AND NOT ename = 'SCOTT';
```

인라인 뷰

```sql
-- 인라인 뷰 : from절에 있는 select문. 제일 먼저 수행
-- 수행 결과를 테이블처럼 사용
SELECT ename, job FROM (SELECT * FROM emp WHERE deptno in (10,20));

SELECT d10.empno, ename, dname, d.loc FROM 
(SELECT *FROM emp WHERE deptno = 10) d10,
(SELECT *FROM dept) d
WHERE d10.DEPTNO = d.DEPTNO;
```

```sql
--rownum : 가상 순번 붙이기. 조회되는 순서대로 1부터 1씩 증가하는 번호
SELECT rownum, empno, ename, sal 
FROM emp WHERE rownum <= 5;
-- 급여 top5를 출력하고 싶었으나. . . 
SELECT rownum, empno, ename, sal 
FROM emp WHERE rownum <= 5 ORDER BY sal DESC;
-- 1. 정렬하고 2. 번호부여
SELECT rownum, empno, ename, sal 
FROM (SELECT empno, ename, sal FROM emp ORDER BY sal DESC)
WHERE rownum <= 5;
-- rownum 지정 범위 내 값 출력
-- rownum 1을 포함하는 조건인 경우 동작
-- rownum 1을 포함하지 않으면 데이터 안나옴
SELECT rownum, empno, ename, sal 
FROM (SELECT empno, ename, sal FROM emp ORDER BY sal DESC)
WHERE rownum >= 5 AND rownum <= 10; -- 데이터 안나옴
-- 1을 포함x -> 인라인 뷰를 2번 감싸주고 rownum을 별칭 붙여서 일반 컬럼으로 전환
SELECT * from
(SELECT ROWNUM rn, empno, ename, sal
FROM (SELECT empno, ename, sal FROM emp ORDER BY sal DESC)
)WHERE rn >= 5 AND rn <= 10;
```

with 

with 별칭 as (서브쿼리) select 컬럼 from 테이블, 별칭

```sql
-- with : select문 최상단에 가상 테이블 이름, 서브쿼리를 미리 정의하고 가져다 씀
-- 근무지가 'DALLAS'인 사원의 부서번호, 부서명, 사원번호, 사원명 출력
SELECT d.deptno, dname, empno, ename 
FROM emp JOIN (SELECT deptno, dname FROM dept WHERE loc = 'DALLAS') d
ON emp.deptno = d.DEPTNO;

WITH dallas_d AS (SELECT deptno, dname FROM dept WHERE loc = 'DALLAS')
SELECT d.deptno, dname, empno, ename
FROM emp e JOIN dallas_d d ON e.DEPTNO = d.DEPTNO;

WITH d10 AS (SELECT *FROM emp WHERE deptno = 10), 
d AS (SELECT * FROM dept)
SELECT d10.empno, ename, dname, d.loc
FROM  d10, d 
WHERE d10.deptno = d.DEPTNO;

-- 부서간의 평균 급여 비교
WITH dept_avg AS (
    SELECT deptno, AVG(sal) AS avg_sal
    FROM emp
    GROUP BY deptno
)
SELECT *
FROM dept_avg da1
JOIN dept_avg da2 ON da1.deptno != da2.deptno;
```

- update set절에 서브 쿼리 사용

**UPDATE** 테이블 **SET** c = (서브쿼리), c = (서브쿼리) **WHERE** 조건

**UPDATE** 테이블 **SET** (c,c) = (서브쿼리) **WHERE** 조건

```sql
-- 20번 부서의 부서명과 지역명을 30번 부서의 부서명과 지역명으로 변경
UPDATE dept01
SET (dname, loc) = (SELECT DNAME , loc FROM dept WHERE deptno = 30)
WHERE deptno = 20;
```