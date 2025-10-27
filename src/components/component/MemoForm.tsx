import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';

type MemoType = {
//   id: number;
//   name: string;
  text: string;
};
type Props = {
  handleAddMemo: (memo: MemoType) => void;
};

const MemoForm = ({handleAddMemo}:Props) => {
    const [text, setText] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
    if (text.trim() === "") return;
        handleAddMemo({ text });
        setText("");
    };


    return (
        <div className="container-fluid">
            <Form className="d-flex " onSubmit={handleSubmit}>
                <Form.Group controlId="num1">
                    <Form.Control
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="入力してください"
                        className="flex-grow-1 me-2"
                    />
                </Form.Group>
                <Button type="submit" variant="primary" className="ms-auto" style={{ writingMode: "vertical-rl", textAlign: "center" }} >
                    送信
                </Button>
            </Form>
        </div>
    )
}

export default MemoForm