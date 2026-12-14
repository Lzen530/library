# 나의 책장

Next.js App Router와 React로 만든 개인 책장입니다. 기본 도서는 7권이며 4권을 완독한 상태로 시작합니다.

## 실행

저장소 루트에서 다음 명령을 실행하고 [책장](http://localhost:3000)을 엽니다. Node.js 20.9 이상이 필요합니다.

```powershell
cd example-book
npm.cmd install
npm.cmd run dev
```

프로덕션 환경을 확인할 때는 개발 서버를 종료한 후 같은 폴더에서 실행합니다.

```powershell
npm.cmd run build
npm.cmd start
```

## 주차별 구현

- 11주차에 해당하는 BookCard와 GenreSection은 도서 정보, BEST 배지와 빈 장르 안내를 표시합니다.
- 12주차의 BookShelf는 제목 검색과 장르 선택을 함께 적용합니다. 결과 권수는 필터를 반영하고 완독률은 전체 책장을 기준으로 계산합니다.
- 13주차에는 BookForm, StarRating과 카드 버튼으로 책 추가, 별점 수정, 읽음 전환, 삭제를 처리합니다. 추천은 현재 5점인 책을 표시하며 BEST는 기본 데이터의 지정값을 따릅니다. 도서 추가 시 검색과 장르 선택을 초기화합니다.
- 14주차에는 공통 Header, 상세 페이지, 404 안내, 페이지별 제목과 조회 API를 구현했습니다. 기본 도서의 상세 경로 7개는 빌드 때 생성합니다.

## 저장과 조회

브라우저의 localStorage에 `my-bookshelf` 키로 책장을 저장합니다. 모든 책을 지워도 빈 책장이 유지됩니다. 저장소를 사용할 수 없으면 새로고침 후 편집 내용이 사라질 수 있습니다.

[상세 페이지 예시](http://localhost:3000/books/almond)와 [전체 도서 API](http://localhost:3000/api/books)는 data/books.js를 사용합니다. 개인별 수정과 삭제는 서버 데이터에 영향을 주지 않습니다. 직접 등록한 책에는 ‘내가 추가’ 배지가 붙고 상세 링크가 없습니다.

[소설 조회 예시](http://localhost:3000/api/books?genre=novel)처럼 genre에 novel, essay, it, poem을 지정할 수 있습니다. 기본 데이터에 없는 장르는 빈 배열을 반환합니다.

## 화면 캡처

[메인](screenshots/main.png) · [상세](screenshots/detail.png) · [API](screenshots/api.png)

## Vercel 배포

Vercel에서 GitHub 저장소 Lzen530/library를 가져오고 Root Directory를 `example-book`으로 지정합니다. Next.js 설정으로 배포한 뒤 생성된 주소에서 /, /books/almond, /api/books를 확인합니다.
