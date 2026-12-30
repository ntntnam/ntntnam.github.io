---
title: "py+sql"
date: "2026-12-30"
category: "SQL"
tag: "DB"
---

oracledb

select → cursor.execute()

→ fetchone()

→ fetchmany()

→ fetchall()

레코드 한줄 → tuple(값, 값, 값…)

여러줄 → 리스트 [tuple, tuple, tuple…]

```python
# pip install oracledb
# 오라클 데이터베이스 드라이버 라이브러리
import oracledb
# 1. 오라클 DB 커넥션(연동) 생성에 필요한 정보 저장
# 호스트 주소, 포트(1521), SID(XE), user, password 
db_user = 'scott'
db_password = 'tiger'
db_dsn = 'localhost:1521/xe'

try :
    # 2. 커넥션 생성
    connection = oracledb.connect(
        user = db_user,
        password = db_password,
        dsn  = db_dsn
    )
    print('DB 연결 성공')
    # 3. sql문 용 커서(cursor) 생성
    cursor = connection.cursor()
    # 4. sql문 수행
    sql = 'select *from dept'
    cursor.execute(sql) # seelct문 전송 -> DB에서 수행 -> 결과를 가져와 커서 객체가 가리키고 있는 상태가 됨
    # 5. 결과 조회(출력)
    rows = cursor.fetchall()    # select한 결과 전체 가져옴(list[(),(),(),...])
    for row in rows:
        print(row, type(row))
        print(f'부서번호{row[0]}, 부서명{row[1]}, 근무지{row[2]}')
except Exception as e:
    print('DB 연결 또는 쿼리 실행중 오류 발생 :', e)
# 6. 연결 종료
finally:
    cursor.close()
    connection.close()
    print('DB 연결 종료')
```

```python
import oracledb

# 오라클 바인드 변수 -> 값이 들어갈 자리에 변수 선언
#                    :1, :2
sql = 'select *from dept where deptno = :1'
# fetch...() : 조회 결과(레코드)를 python객체로 가져오기
# fetchone() : 한줄씩 tuple로 가져옴
# fetchall() : 결과가 여러줄일때 한번에 다 가져오기 [(),(),...] 
# fetchmany(숫자) : 원하는 갯수만큼 가져옴 [(),()] 
db_user = 'scott'
db_password = 'tiger'
db_dsn = 'localhost:1521/xe'

try :
    # 2. 커넥션 생성
    connection = oracledb.connect(
        user = db_user,
        password = db_password,
        dsn  = db_dsn
    )
    print('DB 연결 성공')
    # 3. sql문 용 커서(cursor) 생성
    cursor = connection.cursor()

    # 4. sql문 수행
    d_no = input('검색할 부서번호를 입력하세요 : ')
    # 오라클 바인드 변수 -> 값이 들어갈 자리에 변수 선언
    #                    :1, :2
    sql = 'select *from dept where deptno = :1'
    cursor.execute(sql,[d_no])

    # 5. 결과 조회(출력)
    row = cursor.fetchone()
    if row :
        print(row)
    else :
        print('해당 번호의 부서가 없습니다.')

except Exception as e:
    print('DB 연결 또는 쿼리 실행중 오류 발생 :', e)
# 6. 연결 종료
finally:
    cursor.close()
    connection.close()
    print('DB 연결 종료')

```

```python
import oracledb

# 사원 저오를 이름으로 검색한다.
# 입력받은 검색어로 시작하는 사원 전부 가져온다.
# 대소문자는 구분하지 않는다.

db_user = 'scott'
db_password = 'tiger'
db_dsn = 'localhost:1521/xe'

try :
    # 2. 커넥션 생성
    connection = oracledb.connect(
        user = db_user,
        password = db_password,
        dsn  = db_dsn
    )
    print('DB 연결 성공')
    # 3. sql문 용 커서(cursor) 생성
    cursor = connection.cursor()
    # 4. sql문 수행
    d_name = input("검색할 이름을 입력하세요 : ")
    sql = 'select *from emp where upper(ename) like upper(:1)'
    cursor.execute(sql,[d_name+'%'])
    # 5. 결과 조회(출력)
    rows = cursor.fetchall()
    for i in rows:
        print(i)

except Exception as e:
    print('DB 연결 또는 쿼리 실행중 오류 발생 :', e)
# 6. 연결 종료
finally:
    cursor.close()
    connection.close()
    print('DB 연결 종료')
    
```

```python
import oracledb

db_user = 'scott'
db_password = 'tiger'
db_dsn = 'localhost:1521/xe'

try:
    connection = oracledb.connect('scott/tiger@localhost:1521/xe')
    print('DB 연결 성공')
    cursor = connection.cursor()
    sql = '''select empno, ename, dname  
            from emp inner join dept on emp.deptno = dept.deptno'''
    cursor.execute(sql) 
    # [{empno : 7788, ename : scott}, {empno : 7654, ename : smith}]
    # 컬럼명 가져오기
    print([col for col in cursor.description])
    # [('EMPNO, <DbType DB_TYPE_NUMBER>, 5, None, 4, 0, False),]
    columns = [col[0] for col in cursor.description]
    # ['EMPNO', 'ENAME', 'DNAME']
    rows = cursor.fetchall()
    result = [dict(zip(columns, row)) for row in rows]
    # ['EMPNO', 'ENAME', 'DNAME'], (7788, 'SCOTT', '부서명')
    # dict('EMPNO', 7788) -> {'EMPNO' : 7788, 'ENAME' : 'SCOTT', 'DNAME' : '부서명'}
    for row in result:
        print(row)

except Exception as e:
    print('DB 연결 또는 쿼리 실행중 오류 발생 :', e)
finally:
    cursor.close()
    connection.close()
    print('DB 연결 종료')
```

```python
# 부서번호가 20번이면서 급여가 2500이상인 사원의 사번과 이름, 직책을 출력하세요

import oracledb

db_user = 'scott'
db_password = 'tiger'
db_dsn = 'localhost:1521/xe'

try :
    # 2. 커넥션 생성
    connection = oracledb.connect(
        user = db_user,
        password = db_password,
        dsn  = db_dsn
    )
    print('DB 연결 성공')
    # 3. sql문 용 커서(cursor) 생성
    cursor = connection.cursor()

    # 4. sql문 수행
    sql = 'select empno, ename, job from emp e where e.deptno = 20 and e.sal > 2500'
    cursor.execute(sql)

    # 5. 결과 조회(출력)
    rows = cursor.fetchall()
    for i in rows:
        print(i)

except Exception as e:
    print('DB 연결 또는 쿼리 실행중 오류 발생 :', e)
# 6. 연결 종료
finally:
    cursor.close()
    connection.close()
    print('DB 연결 종료')

# 부서번호가 20번이면서 급여가 2500이상인 사원의 사번과 이름, 직책을 출력하세요
import oracledb

try:
    connection = oracledb.connect('scott/tiger@localhost:1521/xe')
    cursor = connection.cursor()
    #바인드 변수 여러개 - execute()호출시 값 개수 맞게 넣어주기
    sql = 'select empno, ename, job, sal, deptno from emp where deptno = :1 and sal >= :2'
    cursor.execute(sql, [20, 2500])
    rows = cursor.fetchall()
    for r in rows:
        print(f'사번:{r[0]} 이름:{r[1]} 직책:{r[2]} 급여:{r[3]} 부서번호:{r[4]}')

    cursor.execute('select count(*) from emp')
    row = cursor.fetchone()
    print(row[0],'줄')

except Exception as e:
    print('DB 연결 또는 쿼리 실행중 오류 발생 :', e)
finally:
    cursor.close()
    connection.close()
    print('DB 연결 종료')
```

insert
update → cursor.execute() → cursor.rowcount → connection.commit()
delete

rowcount : 몇 줄이 처리 됐는지 반환

```python
import oracledb

db_user = 'scott'
db_password = 'tiger'
db_dsn = 'localhost:1521/xe'

try:
    connection = oracledb.connect(
        user = db_user, password = db_password, dsn  = db_dsn
    )
    cursor = connection.cursor()
    
    sql = 'insert into dept values (:1, :2, :3)'

    cursor.execute(sql,[50, 'IT', 'JEJU'])

    connection.commit()

    if cursor.rowcount > 0:
        print('insert 성공')

except Exception as e:
    print('DB 연결 또는 쿼리 실행중 오류 발생 :', e)
finally:
    cursor.close()
    connection.close()
    print('DB 연결 종료')
```

```python
# emp_seq
# 날짜 타입 컬럼에 값 넣기
import oracledb
from datetime import datetime
# oracle date 컬럼 - python datetime객체
hiredate = datetime(2026, 8, 15)

# 시퀀스로 새로 추가된 값을 가져오고 싶다면
try :
    connection = oracledb.connect('scott/tiger@localhost:1521/xe')
    cursor = connection.cursor()
    
    new_empno = cursor.var(int) # 새로 생성된 사번을 저장할 공간
                              # oralce 값을 받을 준비

    sql = '''insert into emp (empno, ename, job, sal, hiredate, deptno) 
            values (emp_seq.NEXTVAL, :1, :2, :3, :4, :5)
            returning empno into :6
          '''
    cursor.execute(sql,['김스캇', '프로', '3000', hiredate, 50, new_empno])
    connection.commit()

    print(new_empno.getvalue()[0],'번 사원이 추가되었습니다.')

except Exception as e:
    print('DB 연결 또는 쿼리 실행중 오류 발생 :', e)
finally:
    cursor.close()
    connection.close()
    print('DB 연결 종료')
```

```python
# 사원번호를 입력해 해당 사원의 급여를 10% 인상한다.
# 해당 사원이 없으면 사원번호 틀림 출력하고
# 급여가 인상되면 해당 사원의 이름과 인상된 급여를 출력한다.

import oracledb

try:
    connection = oracledb.connect('scott/tiger@localhost:1521/xe')
    cursor = connection.cursor()

    e_no = input('사번 입력')
    sql = '''update emp 
            set sal = sal * 1.1 where empno = :1 ''' 
    cursor.execute(sql, [e_no])

    if cursor.rowcount == 0:
        print('사원번호 틀림')
    else:
        sql = 'select ename, sal from emp where empno = :1'
        cursor.execute(sql, [e_no])
        row = cursor.fetchone()
        print(f'{row[0]}사원의 급여가 인상되었습니다. {row[1]}')

    connection.commit()

except Exception as e:
    print('DB 연결 또는 쿼리 실행중 오류 발생 :', e)
finally:
    cursor.close()
    connection.close()
    print('DB 연결 종료')
```

롤백

```python
import oracledb

connection = oracledb.connect(
    user="scott",
    password="tiger",
    dsn="localhost:1521/XE"
)
cursor = connection.cursor()
try:
# update 1 8000 급여 100증가
    cursor.execute(
        'update emp set sal = sal + 100 where empno = :1', [8000])
    if cursor.rowcount == 0:
            raise Exception('해당 사원 없음1') #강제 예외 발생
    print('급여 1 변경')
# update 2 사원번호를 입력받아 해당 사원의 급여 200증가
# 만약 없다면 1,2 전부 취소
    e_no = input('사원번호 : ' )
    cursor.execute(
        'update emp set sal = sal + 200 where empno = :1', [e_no])

    if cursor.rowcount == 0:
        raise Exception('해당 사원 없음2')
    
    print('급여 2 변경')
    connection.commit();

except Exception as e:
    connection.rollback()
    print(e)
    print("오류 발생")
    print("전체 작업 취소")
finally:
    cursor.close()
    connection.close()
    print('DB 연결 종료')
```

프로시저 호출

```python
import oracledb

conn = oracledb.connect(
    user="scott",
    password="tiger",
    dsn="localhost:1521/XE"
)

cursor = conn.cursor()

result = cursor.callproc(
    "get_emp_info",
    [7369, cursor.var(str), cursor.var(str), cursor.var(int)] 
    #in모드에는 값을 넘겨주고 out모드에는 리스트 형태로 값을 가져옴
)

print(result)

cursor.close()
conn.close()

```

문제

```python
# 사원 관리 프로그램
import oracledb
from datetime import datetime
# DB 연결 함수
def get_connection():
    return oracledb.connect(
        user="scott",
        password="tiger",
        dsn="localhost:1521/XE"
    )

# 조회(select) 결과를 딕셔너리로 만들어 반환하는 함수 rows_to_dict

# 1. 전체 사원을 조회  select_all_emp
def select_all_emp():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('select *from emp') 

    columns = [col[0] for col in cursor.description]
    rows = cursor.fetchall()
    result = [dict(zip(columns, row)) for row in rows]

    cursor.close()
    conn.close()

    return result
    
# 2. 사원 번호로 조회 select_emp
def select_emp(enum):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('select *from emp where empno = :1', [enum]) 
    rows = cursor.fetchone()
    if rows is not None:
        columns = [col[0] for col in cursor.description]
        result = dict(zip(columns, rows))
        cursor.close()
        conn.close()
        return result
    else:
        cursor.close()
        conn.close()
        return None

# 3. 이름으로 검색 search_emp
def search_emp(ename):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('select *from emp where upper(ename) like upper(:1)', [ename+'%']) 

    columns = [col[0] for col in cursor.description]
    rows = cursor.fetchall()
    result = [dict(zip(columns, row)) for row in rows]
    cursor.close()
    conn.close()
    return result

# 4. 사원 등록 insert_emp
def insert_emp(ename, job, sal, hiredate, deptno):
    conn = get_connection()
    cursor = conn.cursor()
    sql = 'insert into emp (empno, ename, job, sal, hiredate, deptno) values (emp_seq.NEXTVAL, :1, :2, :3, :4, :5)'
    cursor.execute(sql,[ename, job, sal, hiredate, deptno])
    
    if cursor.rowcount != 0:
        conn.commit()
        cursor.close()
        conn.close()
        return True
    else:
        cursor.close()
        conn.close()
        return False

# 5. 급여 수정 update_salary
def update_salary(enum, sal):
    conn = get_connection()
    cursor = conn.cursor()
    sql5 = 'update emp set sal = :1 where empno = :2'
    cursor.execute(sql5,[sal, enum])
    if cursor.rowcount != 0:
        conn.commit()
        cursor.close()
        conn.close()
        return True
    else:
        cursor.close()
        conn.close()
        return False

# 6. 사원 삭제 delete_emp
def delete_emp(enum):
    conn = get_connection()
    cursor = conn.cursor()
    sql = 'delete from emp where empno = :1'
    cursor.execute(sql,[enum])
    if cursor.rowcount != 0 :
        conn.commit()
        cursor.close()
        conn.close()
        return True
    else:
        cursor.close()
        conn.close()
        return False

# ==================================================
# 메뉴
# ==================================================

def menu():

    while True:

        print()
        print("=" * 40)
        print("          사원 관리 프로그램")
        print("=" * 40)
        print("1. 전체 사원 조회")
        print("2. 사원번호로 조회")
        print("3. 이름으로 검색")
        print("4. 사원 등록")
        print("5. 급여 수정")
        print("6. 사원 삭제")
        print("0. 프로그램 종료")
        print("=" * 40)

        choice = input("메뉴 선택: ")

        # ------------------------------------------
        # 1. 전체 조회
        # ------------------------------------------

        if choice == "1":

            rows = select_all_emp()

            if not rows:
                print("사원이 없습니다.")
            else:
                for emp in rows:
                    print(
                        emp["EMPNO"],
                        emp["ENAME"],
                        emp["JOB"],
                        emp["SAL"],
                        emp["HIREDATE"],
                        emp["DEPTNO"]
                    )

        # ------------------------------------------
        # 2. 사원번호 조회
        # ------------------------------------------

        elif choice == "2":

            empno = int(input("사원번호: "))

            emp = select_emp(empno)

            if emp is None:
                print("해당 사원이 없습니다.")

            else:
                print("사원번호:", emp["EMPNO"])
                print("이름:", emp["ENAME"])
                print("직업:", emp["JOB"])
                print("급여:", emp["SAL"])
                print("입사일:", emp["HIREDATE"])
                print("부서번호:", emp["DEPTNO"])

        # ------------------------------------------
        # 3. 이름 검색
        # ------------------------------------------

        elif choice == "3":

            name = input("검색할 이름: ")

            rows = search_emp(name)

            if not rows:
                print("검색 결과가 없습니다.")

            else:

                for emp in rows:
                    print(
                        emp["EMPNO"],
                        emp["ENAME"],
                        emp["JOB"],
                        emp["SAL"]
                    )

        # ------------------------------------------
        # 4. 사원 등록
        # ------------------------------------------

        elif choice == "4":

            ename = input("이름: ")
            job = input("직업: ")
            sal = int(input("급여: "))

            date = input("입사일(YYYY-MM-DD): ")
            hiredate = datetime.strptime(
                date,
                "%Y-%m-%d"
            )

            deptno = int(input("부서번호: "))

            result = insert_emp(
                ename,
                job,
                sal,
                hiredate,
                deptno
            )

            if result:
                print("사원 등록 성공")
            else:
                print("사원 등록 실패")

        # ------------------------------------------
        # 5. 급여 수정
        # ------------------------------------------

        elif choice == "5":

            empno = int(input("사원번호: "))
            sal = int(input("변경할 급여: "))

            result = update_salary(
                empno,
                sal
            )

            if result:
                print("급여 수정 성공")
            else:
                print("사원번호 틀림")

        # ------------------------------------------
        # 6. 사원 삭제
        # ------------------------------------------

        elif choice == "6":

            empno = int(input("삭제할 사원번호: "))

            result = delete_emp(empno)

            if result:
                print("삭제 성공")
            else:
                print("사원번호 틀림")

        # ------------------------------------------
        # 0. 종료
        # ------------------------------------------

        elif choice == "0":

            print("프로그램을 종료합니다.")
            break

        else:

            print("잘못된 메뉴입니다.")

# ==================================================
# 프로그램 시작
# ==================================================

menu()
```