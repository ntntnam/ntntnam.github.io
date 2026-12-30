---
title: "PL/sql"
date: "2026-12-30"
category: "SQL"
tag: "DB"
---

Procedural Language/Structured Query Language

SQL 전용 언어로 SQL문에 변수, 제어(반복, 조건), 입출력 등의 프로그래밍 기능을 추가

**프로시저**

DB안에 프로그램을 저장해두고 필요할 때 실행

여러 SQL문을 하나의 프로그램으로 묶어둠

재사용 가능

```sql
create procedure 이름 
(변수명 모드 데이터타입) as 
begin 
SQL문, 제어문, 반복문, 커서
[exception 예외 처리] 
end; 
/ ← 작성한 PL/SQL 블록을 실행해서 DB에 생성
```

```sql
CREATE OR REPLACE PROCEDURE hello
IS
BEGIN
    DBMS_OUTPUT.PUT_LINE('안녕하세요');
END;
/

BEGIN
 hello; -- 프로시저 호출
END;
/
```

```sql

-- 변수 선언 AS(IS) - BEGIN 사이
CREATE OR REPLACE PROCEDURE v_test
AS
	v_name varchar2(20);
	v_age NUMBER;
BEGIN
	v_name := '홍솔데';
	v_age := 10;
	DBMS_OUTPUT.PUT_LINE(v_name);
	DBMS_OUTPUT.PUT_LINE(v_age);
END;

BEGIN
 v_test;
END;
```

```sql
-- 사원 번호를 입력하면 사원 이름과 급여 출력
CREATE OR REPLACE PROCEDURE get_emp (
    p_empno IN NUMBER
)
IS
    v_ename VARCHAR2(20);
    v_sal   NUMBER;
BEGIN
    SELECT ename, sal
    INTO v_ename, v_sal
    FROM emp
    WHERE empno = p_empno;

    DBMS_OUTPUT.PUT_LINE('사원명 : ' || v_ename);
    DBMS_OUTPUT.PUT_LINE('급여 : ' || v_sal);
END;

CALL get_emp(7788);
```

```sql
DROP TABLE emp01 purge;
CREATE TABLE EMP01 
AS SELECT empno, ename, job, sal
FROM emp WHERE 1 = 0;
SELECT * FROM emp01;

DROP SEQUENCE e01_seq;
CREATE SEQUENCE e01_seq;

-- 
CREATE OR REPLACE PROCEDURE add_emp01(
	p_ename IN varchar2,
	p_job IN varchar2,
	p_sal IN NUMBER 
)
IS 
	v_empno NUMBER;
BEGIN
	SELECT e01_seq.nextval INTO v_empno FROM dual;

	INSERT INTO emp01 (empno, ename, job, sal)
	VALUES (v_empno, p_ename,p_job,p_sal);
	
	DBMS_OUTPUT.PUT_LINE('사원 번호 : ' || v_empno);
END;

CALL add_emp01('김제임', '부장','6000');

SELECT * FROM emp01;

-- 사원번호 받아서 삭제하는 프로시저 delete_emp01
CREATE OR REPLACE PROCEDURE delete_emp01(
	p_empno IN NUMBER
)
IS
BEGIN 
	DELETE FROM emp01 WHERE empno = p_empno;
	DBMS_OUTPUT.PUT_LINE('삭제한 사원 번호 : ' || p_empno);
END;

CALL delete_emp01(1);

SELECT * FROM emp01;

-- 사원번호 받아서 삭제하는 프로시저 delete_emp01
CREATE OR REPLACE PROCEDURE delete_emp01(
	p_empno IN NUMBER
)
IS
	v_count NUMBER;
BEGIN 
	-- 사원이 있다면
	SELECT count(*) INTO v_count FROM emp01 WHERE empno = p_empno;
	IF v_count = 1 THEN
		DELETE FROM emp01 WHERE empno = p_empno;
		DBMS_OUTPUT.PUT_LINE('삭제한 사원 번호 : ' || p_empno);
	ELSE 
		DBMS_OUTPUT.PUT_LINE('존재하지 않는 사원 번호입니다.');
	END IF;
END;

CALL delete_emp01(3);

SELECT * FROM emp01;
```

```sql
CREATE OR REPLACE PROCEDURE test_out (
    p_name OUT VARCHAR2,
    p_age  OUT NUMBER
)
IS
BEGIN
    p_name := '김스캇';
    p_age := 20;
END;

--out모드 매개변수 프로시저 호출
-- 1. out된 값을 저장할 수 있는 변수 선언
-- 2. 프로시저 호출시 (변수명 지정)
-- 프로시저가 끝나면 out 변수값 -> 변수에 저장
DECLARE
    v_name VARCHAR2(20);
    v_age  NUMBER;
BEGIN
    test_out(v_name, v_age);

    DBMS_OUTPUT.PUT_LINE('이름 : ' || v_name);
    DBMS_OUTPUT.PUT_LINE('나이 : ' || v_age);
END;
```

```sql
-- 반복문
-- FOR 변수 IN (리스트)
-- LOOP 
-- 	실행문;
-- END LOOP

CREATE OR REPLACE PROCEDURE list_emp01 (
    p_deptno IN NUMBER
)
IS
BEGIN
    FOR rec IN (
        SELECT empno, ename, job, sal
        FROM emp
        WHERE deptno = p_deptno
    )
    LOOP
        DBMS_OUTPUT.PUT_LINE('사원번호 : ' || rec.empno);
        DBMS_OUTPUT.PUT_LINE('사원명 : ' || rec.ename);
        DBMS_OUTPUT.PUT_LINE('직업 : ' || rec.job);
        DBMS_OUTPUT.PUT_LINE('급여 : ' || rec.sal);
        DBMS_OUTPUT.PUT_LINE('-------------------');
    END LOOP;
END;

CALL list_emp01(10);
```

**트리거**

특정 이벤트가 발생하면 DB가 자동으로 실행하는 프로그램

특정 이벤트 → 지정한 테이블에 insert/update/delete 발생

```sql
CREATE TRIGGER 트리거
Timing[BEFORE|AFTER]
EVENT[INSERT|UPDATE|DELETE]
ON 테이블
[FOR EACH ROW]
[WHEN conditions]
BEGIN 
	수행문 -- 트리거가 수행할 문장
END
```

```sql
DROP TABLE emp02 purge;

DROP TABLE emp02 purge;
CREATE TABLE emp02 (
empno NUMBER PRIMARY KEY,
ename varchar2(50),
job varchar2(50)
);

-- 테이블에 값이 insert 될 때마다 '신입사원 추가'를 출력하는 트리거
CREATE OR REPLACE TRIGGER trg_01
AFTER INSERT ON emp02 -- emp02테이블에 insert가 된 이후에 트리거 실행
BEGIN 
	dbms_output.put_line('신입사원 추가');
END;

INSERT INTO emp02 VALUES (3, '이한솔', '사원');

```

```sql
-- 사원 테이블에 사원이 들어오면
-- 급여 테이블에 새로운 데이터를 자동으로 생성
CREATE TABLE sal02 (
salno NUMBER PRIMARY KEY ,
asl NUMBER,
empno NUMBER REFERENCES emp02(empno)
);

CREATE SEQUENCE sal02_seq;

-- 트리거 trg_02
-- emp02 테이블에 새로운 레코드가 추가되면 
-- 그 후에 레코드 추가 -> 이때 새롭게 추가된 레코드에서 사원번호를 가져와서 추가한다.
CREATE OR REPLACE TRIGGER trg_02
AFTER INSERT ON emp02
FOR EACH ROW 
BEGIN
	INSERT INTO sal02
	VALUES (sal02_seq.nextval, 100, :NEW.empno);
END;
-- :NEW -> 새로 추가도니 레코드에서... insert, update에서만 사용가능
-- :OLD -> 제거된 레코드에서... update, delete에서만 사용가능
-- NEW, OLD는 무조건 FOR EACH ROW와 함께 사용 (각각의 줄 별로 동작을 해야함) 
INSERT INTO emp02 VALUES (4, '박제인', '대리');
SELECT *FROM EMP02;
SELECT *FROM SAL02; -- 레코드가 자동 추가되어 있음

-- 트리거 trg_03
-- EMP02 사원 정보가 제거될 때 그 사원의 급여 정보도 같이 삭제
CREATE OR REPLACE TRIGGER trg_03
AFTER DELETE ON emp02
FOR EACH ROW
BEGIN 
	DELETE FROM sal02 WHERE empno = :OLD.empno;
END;

DELETE FROM emp02 WHERE empno = 4;
SELECT *FROM emp02;
SELECT *FROM sal02;
```

```sql
-- 예제
DROP TABLE warehousing purge;
DROP TABLE product purge;

-- 1. 상품 테이블을 작성
CREATE TABLE product(
code varchar2(50) PRIMARY KEY,
name varchar2(50),
company varchar2(50),
price NUMBER,
quantity NUMBER
);
-- 2. 입고 테이블을 작성
CREATE TABLE warehousing (
NO NUMBER PRIMARY KEY,
code varchar2(50) REFERENCES product(code),
w_date DATE  DEFAULT CURRENT_DATE,
w_quantity NUMBER,
unit_cost NUMBER,
w_price NUMBER
);

INSERT INTO product(code, name, company, price) VALUES('A00001', '세탁기', 'LG', 500);
INSERT INTO product(code, name, company, price) VALUES('A00002', '컴퓨터', 'LG', 700);
INSERT INTO product(code, name, company, price) VALUES('A00003', '냉장고', '삼성', 600);

SELECT * FROM product;
SELECT * FROM warehousing;

-- warehousing 테이블에 product이 입력되면 warehousing 수량을 product 테이블의 quantity에 추가하는 트리거
CREATE OR REPLACE TRIGGER trg1
AFTER INSERT ON warehousing 
FOR EACH ROW 
BEGIN 
	UPDATE product SET quantity = :NEW.w_quantity WHERE code = :NEW.code;
END;
-- 값 추가
INSERT INTO warehousing(no, code, w_quantity, unit_cost, w_price)
VALUES(2, 'A00002', 10, 680, 6800);
INSERT INTO warehousing(no, code, w_quantity, unit_cost, w_price)
VALUES(3, 'A00003', 10, 220, 2200);

SELECT * FROM product;
SELECT * FROM warehousing;

-- warehousing된 product에 대해서 warehousing 수량이 변경되면 product 테이블의 quantity 역시 변경하는 갱신 트리거 
CREATE OR REPLACE TRIGGER trg2
AFTER UPDATE ON warehousing
FOR EACH ROW
BEGIN
	UPDATE product SET quantity = :NEW.w_quantity WHERE code = :NEW.code;
END;
-- 값 수정
UPDATE warehousing SET w_quantity = 8, w_price = 2200 WHERE no = 3;

SELECT * FROM product;
SELECT * FROM warehousing;

-- warehousing 테이블에서 warehousing되었던 상황이 삭제되면 product 테이블에 w_quantity에서 삭제된 w_quantity 만큼을 빼는 삭제 트리거
CREATE OR REPLACE TRIGGER trg3
AFTER DELETE ON warehousing
FOR EACH ROW
BEGIN 
	UPDATE product SET quantity = quantity-:OLD.w_quantity WHERE code = :OLD.code;
END;
-- 값 삭제
DELETE FROM warehousing WHERE no = 3;

SELECT * FROM product;
SELECT * FROM warehousing;
```

**함수(사용자 정의)** : 값을 계산해서 돌려주는 프로그램

```sql
-- GRANT CREATE PROCEDURE TO SCOTT;(함수는 프로시저 생성 권한으로 만들 수 있음)
--CREATE OR REPLACE FUNCTION 함수명 (
--    매개변수 IN 자료형
--)
--RETURN 반환자료형
--IS
--    변수 선언;
--BEGIN
--    실행문;
--    RETURN 반환값;
--END;

CREATE OR REPLACE FUNCTION get_name (
    p_empno IN NUMBER
)
RETURN varchar2
IS
    v_ename varchar2(30);
BEGIN
    SELECT ename
    INTO v_ename
    FROM emp
    WHERE empno = p_empno;
    RETURN v_ename;
END;

-- 값이 들어와야 하는 자리에서 함수 호출 가능
SELECT ename, get_name(7788) FROM emp WHERE empno = 7788;
SELECT ename, get_name(7788) FROM emp WHERE ename = get_name(7788);
```

```sql
CREATE OR REPLACE FUNCTION get_grade (
    p_sal IN NUMBER
)
RETURN VARCHAR2
IS
BEGIN
    IF p_sal >= 3000 THEN
        RETURN 'A';

    ELSIF p_sal >= 2000 THEN
        RETURN 'B';

    ELSIF p_sal >= 1000 THEN
        RETURN 'C';

    ELSE
        RETURN 'D';

    END IF;
END;

SELECT ename, sal, get_grade(sal) AS grade FROM emp;

CREATE TABLE emp_result (
empno NUMBER,
grade varchar2(10)
);

INSERT INTO emp_result SELECT empno, get_grade(sal) FROM emp;
SELECT *FROM emp_result;
-- select절, where, order by insert, update 값이 들어가는 자리는 함수 호출이 가능
```