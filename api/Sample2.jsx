import React, {useState, useEffect} from "react";
import axios from "axios";
// 외부 API 호출방법
// 2. axios : 외부 라이브러리 사용 - 설치 필요
export default function Sample2(props) {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("https://my-json-server.typicode.com/typicode/demo/posts")
    // axios.get("https://naver.com/")
        .then((res) => {
          console.log("Content-Type : " , res.headers["content-type"]);
          // fetch와의 가장 큰 차이점: axios 라이브러리가 자동으로 res.data에 값을 넣어준다.
          setData(res.data);
        })
        .catch((e) => {
          console.log("error~! : ", e);
        })
  }, []);

  return (
      <div>
        <h1>API (AXIOS)</h1>
        {data && data.map((d) => {
          return <p key={d.id}>{d.id} : {d.title}</p>
        })}
      </div>
  )
}