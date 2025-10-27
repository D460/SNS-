import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import MemoForm from '../components/component/MemoForm'; 
import MemoCard from '../components/component/MemoCard'
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';




type MemoType = {
  id: string;
  name: string;
  text: string;
  updatedText?: string;
};


const MemoPage: React.FC = () => {

  const [memos, setMemos] = useState<MemoType[]>([]);

  // 初期データ取得
  useEffect(() => {
    axios.get('http://localhost:3001/memos')
      .then(res => setMemos(res.data))
      .catch(err => console.error(err));
  }, []);

  // メモ追加機能
  const AddMemo = (memo: { text: string }) => {
    const newMemo: MemoType = {
      id: uuidv4(),
      name: `メモ${memos.length + 1}`,
      text: memo.text
    };

    axios.post('http://localhost:3001/memos', newMemo)
      .then(res => setMemos(prev => [...prev, res.data]))
      .catch(err => console.error("追加エラー:", err));
  };

  // メモ削除機能
  const handleDelete = (id: string) => {
    const confirmDelete = window.confirm("このメモを削除してもよろしいですか？");

    if (!confirmDelete) return;

    axios.delete(`http://localhost:3001/memos/${id}`)
      .then(() => setMemos(prev => prev.filter(memo => memo.id !== id)))
      .catch(err => console.error("削除エラー:", err));
  };

  // メモ編集機能
  const handleEdit = (id: string, updatedText: string) => {
    const updatedMemo = memos.find(memo => memo.id === id);
    if (!updatedMemo) return; // メモが見つからない場合は何もしない

    const newMemo = { ...updatedMemo, text: updatedText };    
    axios.put(`http://localhost:3001/memos/${id}`, newMemo)
      .then(res => {
        setMemos(prev => prev.map(memo => memo.id === id ? res.data : memo));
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
                      {memos.map((memo) => (<MemoCard memo={memo} handleDelete={handleDelete} handleEdit={handleEdit} key={memo.id} />))}
                    </div>
                    <Card.Footer className="bg-light">
                        <MemoForm handleAddMemo={AddMemo} /> 
                    </Card.Footer>
                </Card>
            </Col>
        </Row>
    </Container>
  );
}


export default MemoPage;