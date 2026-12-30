---
title: "join"
date: "2026-12-30"
category: "SQL"
tag: "DB"
---

JOIN :
한 테이블의 행을 다른 테이블의 행에 연결하여 두개 이상의 테이블을 결합하는 연산
from절에 테이블 이름을 나열하고 where 절에 조인의 조건(테이블 수 - 1 개)를 사용한다.

- **Equi join** : 참조관계의 컬럼의 같은 값을 기준으로 조인한다.(inner join)
select 컬럼... from 테이블1 (별칭), 테이블2 (별칭) ...n
**where 조인 조건(테이블 수 - 1개) and 조건**
- **inner join**
select 컬럼명... from 테이블1 (별칭) inner join 테이블2 (별칭)
**on 테이블1.컬럼 = 테이블2.컬럼** where 조건
- **using** : 두 테이블간의 조인 조건에 사용되는 컬럼명이 같다면 Using 사용
select 컬럼명... from 테이블1 (별칭) inner join 테이블2 (별칭)
Using (컬럼명)
- **natural join** : 조건절을 생략하고 자동적으로 공통 컬럼을 찾아 내부적으로 조인문 생성
select 컬럼명.. from 테이블1 (별칭) NATURAL JOIN 테이블2 (별칭);
- **Non Equi join** : 참조관계의 컬럼없이 다른 조건을 사용해 조인한다.
select * from emp e, salgrade s
where e.sal between s.losal and s.hisal;
- **Outer join** : 조인 조건에 만족하지 않는 행도 나타낸다.
select 컬럼... from 테이블1 (별칭) left/right outer join 테이블2 (별칭)
on 조인 조건;
- **Self Join** : 한 테이블 내에서 조인한다.
- - 상사의 이름을 알아내자!!
select e.ename||'의 상사는 ' || m.ename||'입니다.' as "상사 정보"
from emp e, emp m where e.mgr = m.empno;

```sql
-- SCOTT의 사원번호, 직책, 부서명, 근무지를 출력하세요.
-- 크로스 조인 : 모든 줄을 결합
SELECT * FROM emp, dept ORDER BY empno, dept.DEPTNO;
-- where에 조인 조건 추가(잘못된 데이터 제거)
SELECT * FROM emp, DEPT
WHERE emp.DEPTNO = dept.DEPTNO 
ORDER BY empno, dept.DEPTNO;
-- 같은 이름의 컬렁이 존재하면 테이블명.컬럼명으로 호출
SELECT empno, job, dname, loc, dept.DEPTNO
FROM emp, dept
WHERE emp.deptno = dept.DEPTNO ;
-- 테이블 별칭
SELECT empno, job, dname, loc, d.DEPTNO
FROM emp e, dept d
WHERE e.deptno = d.DEPTNO ;

SELECT empno, job, dname, loc, d.DEPTNO
FROM emp e, dept d
WHERE e.deptno = d.DEPTNO AND d.deptno IN (10,20);

--inner join
SELECT dname, ename, loc
FROM emp e INNER JOIN dept d
ON e.DEPTNO = d.DEPTNO
WHERE ename = 'SCOTT';

SELECT *FROM CUSTOMER;
SELECT *FROM orders ORDER BY custid;
-- 조인이 되지 않은 레코드는 나오지 않음
SELECT * 
FROM CUSTOMER c INNER JOIN orders  o
ON c.custid = o.CUSTID;

SELECT * 
FROM dept INNER JOIN EMP 
USING (deptno)
WHERE deptno = 30;

SELECT *FROM dept NATURAL JOIN emp;

-- 박지성이 주문한 책의 이름과 구매 가격 출력
-- 3개의 테이블을 join하자
SELECT bookname, saleprice
FROM CUSTOMER c, ORDERS o, BOOK b
WHERE c.CUSTID = o.CUSTID AND b.BOOKID = o.BOOKID AND name='박지성' ;

SELECT name, bookname, saleprice
FROM CUSTOMER c INNER JOIN orders o
ON c.CUSTID = o.CUSTID 
INNER JOIN book b
ON o.BOOKID = b.BOOKID
WHERE name = '김연아';

SELECT name, bookname, saleprice
FROM CUSTOMER c
JOIN orders o USING (custid)
JOIN book b USING (bookid)
WHERE name = '추신수';

SELECT name, bookname, saleprice
FROM CUSTOMER NATURAL JOIN orders NATURAL JOIN book;

SELECT *FROM dept;
SELECT *FROM dept d JOIN EMP e ON d.DEPTNO = e.DEPTNO;

SELECT * FROM
dept d LEFT outer JOIN emp e ON d.deptno = e.deptno;

SELECT *
FROM dept d, emp e
WHERE e.DEPTNO(+) = d.deptno; -- 부족한 쪽에 (+)를 붙여준다.

SELECT *FROM SALGRADE, emp
WHERE sal BETWEEN losal AND HISAL AND ename = 'SCOTT';

SELECT *
FROM emp
JOIN SALGRADE 
ON sal BETWEEN losal AND hisal 
WHERE ename = 'SMITH';

-- SCOTT사원의 부서명, 직책, 급여 등급을 출력하세요
SELECT job, dname, grade 
FROM emp e, SALGRADE a, dept d
WHERE e.deptno = d.DEPTNO AND e.sal BETWEEN losal AND a.HISAL  AND ename = 'SCOTT'

SELECT job, dname, grade
FROM EMP e
JOIN DEPT d 
ON e.deptno = d.deptno
JOIN SALGRADE s
ON sal BETWEEN losal AND hisal 
WHERE ename = 'SCOTT';

-- 하나의 테이블을 두개의 테이블처럼 다루기
-- 사원의 정보 + 상사 사원의 정보
SELECT *
FROM emp e, emp m
WHERE e.empno = m.MGR;

SELECT e.ename || '의 상사는 ' || nvl(m.ename,'-') ||'입니다.'
FROM emp e LEFT JOIN emp m ON e.mgr = m.empno;

-- ANSI 표준 문법 -> SQL:1999, SQL99 방식
-- JOIN, ON
-- left|right|full outer join 
```

집합 연산

두개 이상의 select문의 결과를 하나로 결합

1. 위 아래 select 절의 컬럼 수 동일해야 함
2. order by는 합쳐서 한번만 사용 가능 (제일 끝에 위치)

합집합 : UNION 중복 없이 출력, all을 붙이면 중복으로 출력

교집합 : INTERSECT 공통으로 존재하는 행 출력

차집합 : MINUS 첫번째 집합에만 존재하는 행 출력

```sql
-- 합집합 (중복x)
SELECT empno, ename FROM emp WHERE ename LIKE '%A%'
UNION
SELECT empno, ename FROM emp WHERE ename LIKE '%S%';
-- 합집합 (중복o)
SELECT empno, ename FROM emp WHERE ename LIKE '%A%'
UNION all
SELECT empno, ename FROM emp WHERE ename LIKE '%S%';

-- 교집합
SELECT job FROM emp WHERE deptno = 10
INTERSECT 
SELECT job FROM emp WHERE deptno = 20;

-- 차집합
SELECT job FROM emp WHERE deptno = 10
MINUS
SELECT job FROM emp WHERE deptno = 20;
```

```sql
-- 1. 도서번호가 1인 도서의 이름
SELECT bookname FROM book WHERE BOOKID = 1;

-- 2. 가격이 20,000원 이상인 도서의 이름
SELECT bookname FROM book WHERE price >= 20000;

-- 3. '박지성'의 총 구매액
SELECT sum(saleprice) 
FROM orders o 
JOIN CUSTOMER c 
ON o.CUSTID = c.CUSTID 
WHERE name = '박지성';

SELECT sum(saleprice)
FROM orders o, CUSTOMER c 
WHERE o.CUSTID = c.CUSTID AND name = '박지성';

-- 4. '박지성'이 구매한 도서의 수 
SELECT count(bookid) 
FROM orders o 
JOIN CUSTOMER c 
ON o.CUSTID = c.CUSTID 
WHERE name = '박지성';

-- 5. '박지성'이 구매한 도서의 출판사 수
SELECT count(b.PUBLISHER) 
FROM orders o 
JOIN CUSTOMER c 
ON o.CUSTID = c.CUSTID  
JOIN BOOK b
ON b.BOOKID = o.BOOKID 
WHERE name = '박지성';

-- 6. '박지성'이 구매한 도서의 이름, 가격, 정가와 판매가격의 차이
SELECT bookname, price, price-saleprice 
FROM orders o
JOIN CUSTOMER c
ON o.CUSTID = c.CUSTID  
JOIN BOOK b
ON b.BOOKID = o.BOOKID 
WHERE name = '박지성';

-- 7. 주문 내역 중 박지성이 구매하지 않은 도서의 이름
SELECT DISTINCT BOOKNAME 
FROM ORDERS o 
JOIN CUSTOMER c 
ON o.CUSTID = c.CUSTID 
JOIN BOOK b 
ON b.BOOKID = o.BOOKID 
WHERE name != '박지성';

SELECT DISTINCT bookname
FROM Customer, Orders, Book 
WHERE Customer.custid=Orders.custid AND Orders.bookid=Book.bookid
         AND Customer.name <> '박지성';

-- 8. 2025년 7월 4일부터 7월 7일간 주문 받은 책의 이름과 주문자 이름
SELECT bookname, name
FROM orders o
JOIN CUSTOMER c
ON o.CUSTID = c.CUSTID  
JOIN BOOK b
ON b.BOOKID = o.BOOKID 
WHERE orderdate BETWEEN '2025-07-04' AND '2025-07-07';

-- 9. 고객별 총 주문 금액과 평균
SELECT name, sum(saleprice), avg(saleprice)
FROM orders o
JOIN CUSTOMER c
ON o.CUSTID = c.CUSTID
GROUP BY c.NAME ;
```