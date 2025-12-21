import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';

type NewMemoType = {
  title: string;
  content: string;
};

type Props = {
  handleAddMemo: (memo: NewMemoType) => void;
};

const MemoForm = ({ handleAddMemo }: Props) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (title.trim() === "" || content.trim() === "") return;

    handleAddMemo({ title, content });

    setTitle("");
    setContent("");
  };

  return (
    <div className="container-fluid">
      <Form className="d-flex flex-column gap-2" onSubmit={handleSubmit}>
        <Form.Control
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="タイトルを入力"
        />

        <Form.Control
          as="textarea"
          rows={2}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="内容を入力"
        />

        <Button type="submit" variant="primary" className="align-self-end">
          送信
        </Button>
      </Form>
    </div>
  );
};

export default MemoForm;