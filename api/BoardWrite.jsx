import React, {useState} from "react";

export default function BoardWrite(props) {
  const [form, setForm] = useState({
    title : '',
    content : '',
    writer : '',
  });

  // const onChange
  return (
      <div>
        <h2>글쓰기</h2>
        <form onSubmit={(e) => {
          e.preventDefault();
          setForm((prev) => ({...prev, [title]: title.value}));
        }}>
          <p><input name="title" placeholder="title" /></p>
          <p><textarea name="content" placeholder="content" /></p>
          <p><input name="writer" placeholder="writer" /></p>
        </form>
      </div>
  );


}