import React , { useState } from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css'; // BootstrapのCSSをインポート
import { Form, Button } from 'react-bootstrap';
import './MemoCard.css';


type MemoType = {
  id: string;
  name: string;
  text: string;
  };

  type MemoProps = {
    memo: MemoType;
    handleDelete: (id: string) => void;
    handleEdit: (id: string, updatedText: string) => void; 
  };
const MemoCard: React.FC<MemoProps> = ({ memo, handleDelete, handleEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(memo.text);

  const handleSave = () => {
    handleEdit(memo.id, editText);
    setIsEditing(false);
  };

  return (
    <Col xs="auto" className="mb-3">
        <Card className="bubble bubble-right ms-auto" style={{ width: "80%" }} >
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div>
              <strong>ID:</strong>{memo.id}
              <strong>タイトル:</strong>{memo.name}
            </div>
            <div className="d-flex flex-column align-items-end gap-2">
              <Button className="btn btn-danger mb-2" style={{ minWidth: '60px' }} onClick={() => handleDelete(memo.id)}>削除</Button>
              {isEditing ? (
                <Button variant="success" onClick={handleSave}>保存</Button>
              ) : (
                <Button variant="secondary" onClick={() => setIsEditing(true)}>編集</Button>
              )}
            </div>
          </div>
          {isEditing ? (
            <Form.Control
              as="textarea"
              rows={3}
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="mb-2"
            />
          ) : (
            <p>{memo.text}</p>
          )}
        </Card>
    </Col>
  );
};

export default MemoCard