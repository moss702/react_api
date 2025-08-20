import React, {useState, useEffect} from "react";
import {useLocation, useNavigate} from 'react-router-dom';
import axios from "axios";

export default function Board(props) {
  const [data, setData] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    console.log(location);
    console.log(queryParams.toString());

    const page = queryParams.get("page");
    console.log(page);

    axios.get(`/boardrest/list`)
        .then((res) => {
          console.log("Content-Type : ", res.headers['content-type']);
          console.log("data : ", res.data);
              setData(res.data);
        })
        .catch((e) => {
          console.log('error~~~ : ', e);
        });
  }, []);


  return (
      <div>
        <h1>Board List Data</h1>
        <button onClick={() => {
          navigate("register");
        }}>글 작성하기</button>
        <ul>
          {Array.isArray(data?.list) && data.list.map((d) => {
            return <li key={d.bno} onClick={(e) => {
              navigate(`reply/${d.bno}`);
            }}>{d.title}</li>
          })}
        </ul>
      </div>
  )
}