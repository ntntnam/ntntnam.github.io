---
title: "정리"
date: "2026-12-30"
category: "SQL"
tag: "DB"
---

모델링 (+정규화)

개체

속성 - 식별자, 일반, 다중, 복합, … 

관계

관계 개체 수
1진 : 한 개의 개체가 자기 자신과 관계를 맺는 경우
2진 : 두 개의 개체가 관계를 맺는 경우
3진 : 세 개의 개체가 관계를 맺는 경우

1:1
1:n + 최솟값
n:m

isa - 상속
개체 → 테이블
속성 → 컬럼
관계

다중값 컬럼
복합 컬럼 → 동일한 접두어를 붙여 개념적으로 묶어주면 좋음
(addr_city, addr_detail … phone1, phone2, phone3)

약한 개체 → 강한 개체의 PK 참조 + 식별자

회사

부서 (부서번호pk, 부서이름)

사원 (사원번호pk, 사원 이름, 직책, 부서번호fk)

부양 가족(사원번호fk, 이름pk, 나이)

근무기록(부서번호fk, 사원번호fk, 기간, 직책)

Customer(Cust#(PK), Cname, Street, City, State, Zip, Phone)
Product(Prod#(PK), Description, StandardPrice)
Invoice(Invoice#(PK), Date, TotalOrderAmt, Terms, ShipVia, Cust#(FK))
LineItem((Invoice#, Prod#)(PK), Quantity, SellPrice)

계정 생성

권한(롤) 부여

테이블 생성
컬럼 타입
제약 조건

select [distinct] 컬럼명 from 테이블 where 조건 group by 컬럼, 컬럼 having 그룹 조건 order by 컬럼 
insert into 테이블 (컬럼 리스트) values (값 리스트)
update 테이블 set 컬럼 = 수정할 값, 컬럼 = 수정할 값, … where 조건
delete from 테이블 where 조건

join
subquery

transcation - commit/rollback

index / view

권한

윈도우함수

프로시저
모델링