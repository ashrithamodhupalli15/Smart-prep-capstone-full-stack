import { useEffect, useState } from 'react';
import { fetchQuestions, submitAnswers } from '../services/quizService';
import QuizCard from '../components/QuizCard';

export default function Quiz(){
  const [questions,setQuestions]=useState([]);
  const [answers,setAnswers]=useState([]);
  const [result,setResult]=useState(null);

  useEffect(()=>{ fetchQuestions().then(r=>setQuestions(r.questions)).catch(()=>{}); },[]);

  const toggleAnswer = (qid, option)=>{
    setAnswers(prev=>{
      const other = prev.filter(a=>a.id!==qid);
      return [...other, { id: qid, answer: option, correct: option=== (questions.find(q=>q.id===qid)?.answer) }];
    });
  };

  const handleSubmit = async ()=>{
    const res = await submitAnswers(answers);
    setResult(res);
  };

  return (
    <div>
      <h2>Practice Test</h2>
      <div style={{ display: 'grid', gap: 16 }}>
        {questions.map(q=> (
          <div key={q.id}>
            <QuizCard question={q} />
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
              {q.options.map(opt=> (
                <button key={opt} className="button" style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.06)' }} onClick={()=>toggleAnswer(q.id,opt)}>{opt}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 16 }}>
        <button className="button" onClick={handleSubmit}>Submit</button>
      </div>
      {result && <div className="card" style={{ marginTop: 12 }}>Score: {result.score}/{result.total} - Passed: {String(result.passed)}</div>}
    </div>
  );
}

