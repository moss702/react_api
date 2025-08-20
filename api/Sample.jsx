import React, {useState, useEffect} from "react";

export default function Sample(props) {
  // Api 호출을 통해 받아올 데이터 저장
  const [data, setData] = useState(null);

  // useEffect의 첫번째 인자는 렌더링 후 실행할 함수
  // 두번째 인자는 [] : 의존성 배열. 생성될때 단 한번만 호출함!
        // ex. [no] 생성될때 호출 + no가 변경될때 실행
  // 두번째 인자 생략시, 렌더링 할때마다 useEffect 실행
  useEffect(() => {
    // 외부 API 호출방법
    // 1. fetch : 자바 스크립트 내장함수
    window
        .fetch(`https://my-json-server.typicode.com/typicode/demo/posts`)
        .then((res) => {
          console.log("Content-Type : ", res.headers.get("content-type"));
          return res.json();
        })
        // 성공했을때 then으로 이동
        .then((d) => {
          setData(d);
        })
        // 잘못됐을때 catch로 이동
        .catch((e) =>{
          console.log("error : ", e);
        });
  }, []);


  return (
    <div>
      <h1>API DATA</h1>
      {data && data.map((d) => {
        return <p key={d.id}>{d.id} : {d.title}</p>
      })}
    </div>
  )
}