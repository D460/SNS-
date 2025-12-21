import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import MemoForm from '../components/component/MemoForm';
import MemoCard from '../components/component/MemoCard';
import axios from 'axios';

type MemoType = {
  id: number;
  title: string;
  content: string;
};

type NewMemoType = {
  title: string;
  content: string;
};

const MemoPage: React.FC = () => {
  const [memos, setMemos] = useState<MemoType[]>([]);

  // 初期データ取得
  useEffect(() => {
    axios.get('http://localhost:3001/api/notes')
      .then(res => setMemos(res.data))
      .catch(err => console.error(err));
  }, []);

  // メモ追加
  const AddMemo = (memo: NewMemoType) => {
    axios.post('http://localhost:3001/api/notes', memo)
      .then(res => {
        setMemos(prev => [...prev, { id: res.data.id, ...memo }]);
      })
      .catch(err => console.error("追加エラー:", err));
  };

  // メモ削除
  const handleDelete = (id: number) => {
    if (!window.confirm("このメモを削除してもよろしいですか？")) return;

    axios.delete(`http://localhost:3001/api/notes/${id}`)
      .then(() => setMemos(prev => prev.filter(memo => memo.id !== id)))
      .catch(err => console.error("削除エラー:", err));
  };

  // メモ編集
  const handleEdit = (id: number, updatedContent: string) => {
    const target = memos.find(m => m.id === id);
    if (!target) return;

    const updatedMemo = { ...target, content: updatedContent };

    axios.put(`http://localhost:3001/api/notes/${id}`, updatedMemo)
      .then(() => {
        setMemos(prev => prev.map(m => m.id === id ? updatedMemo : m));
      })
      .catch(err => console.error("編集エラー:", err));
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="d-flex flex-column" style={{ height: '80vh' }}>
            <Card.Header className="bg-primary text-white">SNS風メモアプリ</Card.Header>
            <div className="flex-grow-1 overflow-auto p-3">
              {memos.map((memo) => (
                <MemoCard
                  memo={memo}
                  handleDelete={handleDelete}
                  handleEdit={handleEdit}
                  key={memo.id}
                />
              ))}
            </div>
            <Card.Footer className="bg-light">
              <MemoForm handleAddMemo={AddMemo} />
            </Card.Footer>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default MemoPage;