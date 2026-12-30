---
title: "분석함수"
date: "2026-12-30"
category: "SQL"
tag: "DB"
---

-분석함수
-- NTILE() : PARTITION을 지정된 수 만큼의 등급으로 나누어 각 등급 번호를 출력
-- NTILE(지정한 수) over([동일 그룹으로 묶어줄 컬럼명] [컬럼에 대한 정렬] [그룹내 소그룹 구분])

- RANK() : 동등 순위가 발생하면 다음 순위는 중복된 값만큼 증가시키고 매긴다.
-- RANK() OVER (PARTITION BY 컬럼명 ORDER BY 정렬기준 정렬방식)

-- DENSE_RANK() : 동등 순위가 발생하면 다음 순위는 중복된 값을 무시하고 바로 다음 번호로 매긴다.
-- ROW_NUMBER() : 동등 순위 자체를 인식하지 않고 매번 번호가 증가하여 매긴다.
-- FIRST_VALUE() / LAST_VALUE() : 첫 번째 및 마지막 값 조회
-- LEAD() / LAG() : 이전 및 이후 행 조회

```sql
--분석함수
-- NTILE() : PARTITION을 지정된 수 만큼의 등급으로 나누어 각 등급 번호를 출력
-- NTILE(지정한 수) over([동일 그룹으로 묶어줄 컬럼명] [컬럼에 대한 정렬] [그룹내 소그룹 구분])
SELECT ename, sal,
       NTILE(4) OVER (ORDER BY sal DESC) AS grade
FROM emp;
-- 부서+직책별로 그룹화 후 소그룹 내에서 급여 내림차순으로 정렬
SELECT deptno, job, ename, sal,
NTILE(2) OVER(PARTITION BY deptno, job ORDER BY sal desc) AS tile_n
FROM emp;

-- RANK() : 동등 순위가 발생하면 다음 순위는 중복된 값만큼 증가시키고 매긴다. 
-- RANK() OVER (PARTITION BY 컬럼명 ORDER BY 정렬기준 정렬방식)  
-- DENSE_RANK() : 동등 순위가 발생하면 다음 순위는 중복된 값을 무시하고 바로 다음 번호로 매긴다. 
-- ROW_NUMBER() : 동등 순위 자체를 인식하지 않고 매번 번호가 증가하여 매긴다. 

SELECT deptno, ename, sal,
       RANK()       OVER (PARTITION BY deptno ORDER BY sal DESC) AS rk,
       DENSE_RANK() OVER (PARTITION BY deptno ORDER BY sal DESC) AS dense_rk,
       ROW_NUMBER() OVER (PARTITION BY deptno ORDER BY sal DESC) AS row_num
FROM emp;

-- FIRST_VALUE() / LAST_VALUE() : 첫 번째 및 마지막 값 조회
-- ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
-- 현재 그룹 내의 첫번째 행부터 마지막 행까지 전체를 연산 범위로
-- 지정 안하면 "첫번째 행부터 현재 행까지"범위에서 가져옴
SELECT deptno, ename, sal,
       FIRST_VALUE(sal) OVER (
           PARTITION BY deptno ORDER BY sal DESC
       ) AS "최고 급여",
       LAST_VALUE(sal) OVER (
           PARTITION BY deptno ORDER BY sal DESC
           ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
       ) AS "최저 급여",
       FIRST_VALUE(sal) OVER (
           PARTITION BY deptno ORDER BY  sal ASC
       ) AS "최저 급여2"
FROM emp;

-- LEAD() / LAG() : 이전 및 이후 행 조회

SELECT ename, hiredate, sal,
       LAG(sal, 1, 0)  OVER (ORDER BY hiredate ASC) AS prev_emp_sal,
       LEAD(sal, 1, 0) OVER (ORDER BY hiredate ASC) AS next_emp_sal
FROM emp;
```

```sql
-- 그룹
-- ROLL UP : GROUP BY절과 함께 사용. 소계와 총계를 자동으로 생성
-- 		   : 단계별 집계 결과
SELECT deptno, job, SUM(sal) AS total_sal
FROM emp
GROUP BY ROLLUP(deptno, job)
ORDER BY deptno, job;
-- (A,B) : A와 B로 그룹화 된 상세 집계
-- (A) : A기준 소계(그룹별로 합산한 결과)
-- () : 전체 종계

-- GROUPING (컬럼) : 해당 컬럼이 소계/총계 계산에 사용되어 
-- NULL로 채워지면 1, 일반 집계 컬럼이면 0 반환
SELECT 
    CASE WHEN GROUPING(deptno) = 1 THEN '총계' ELSE TO_CHAR(deptno) END AS deptno_label,
    CASE WHEN GROUPING(job) = 1 AND GROUPING(deptno) = 0 THEN '부서소계' ELSE job END AS job_label,
    SUM(sal) AS total_sal
FROM emp
GROUP BY ROLLUP(deptno, job);
```