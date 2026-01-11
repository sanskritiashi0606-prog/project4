import React from 'react';
import './App.css';

const App = () => {

  const scheduleData = [
    { day: 'MONDAY',    sub1: 'DDCA',   sub2: 'DSA',    sub3: 'FEDFUI',  time: '7:10 AM – 12:50 PM' },
    { day: 'TUESDAY',   sub1: 'MATHS',  sub2: 'DSA',    sub3: 'FEDFUI',  time: '7:10 AM – 12:50 PM' },
    { day: 'WEDNESDAY', sub1: 'DSA',    sub2: 'DDCA',   sub3: 'ENGLISH', time: '7:10 AM – 12:50 PM' },
    { day: 'THURSDAY',  sub1: 'DSA',    sub2: 'DDCA',   sub3: 'ENGLISH', time: '7:10 AM – 12:50 PM' },
    { day: 'FRIDAY',    sub1: 'MATHS',  sub2: 'FEDFUI', sub3: 'DSA',     time: '7:10 AM – 12:50 PM' },
    { day: 'SATURDAY',  sub1: 'MATHS',  sub2: 'FEDFUI', sub3: 'DSA',     time: '7:10 AM – 12:50 PM' },
  ];

  return (
    <div className="main-container">
      
      <h1 className="main-title">
        TIME-TABLE</h1>
      
      <div className="table-wrapper">
        <table className="custom-table">
          <thead>
            <tr>
              <th>DAY</th>
              <th>SUBJECT 1</th>
              <th>SUBJECT 2</th>
              <th>SUBJECT 3</th>
              <th>TIME</th>
            </tr>
          </thead>
          <tbody>
            {scheduleData.map((row, index) => (
              <tr key={index}>
                <td className="day-cell">{row.day}</td>
                <td>{row.sub1}</td>
                <td>{row.sub2}</td>
                <td>{row.sub3}</td>
                <td className="time-cell">{row.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;