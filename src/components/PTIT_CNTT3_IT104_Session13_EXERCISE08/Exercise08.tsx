import React, { Component } from 'react';
import './Exercise08.css';

type Task = {
  id: number;
  name: string;
  assign: string;
  status: boolean;
  created_at: Date;
};

interface State {
  tasks: Task[];
}

export default class Todolist extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      tasks: [
        {
          id: 1,
          name: 'Thiết kế giao diện Header',
          assign: 'Nguyễn Văn A',
          status: false,
          created_at: new Date('2024-03-21T13:12:12')
        },
        {
          id: 2,
          name: 'Thiết kế giao diện Footer',
          assign: 'Nguyễn Văn B',
          status: true,
          created_at: new Date('2024-03-21T15:10:50')
        }
      ]
    };
  }

  formatDate = (date: Date) => {
    const d = date.getDate().toString().padStart(2, '0');
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const y = date.getFullYear();
    const hh = date.getHours().toString().padStart(2, '0');
    const mm = date.getMinutes().toString().padStart(2, '0');
    const ss = date.getSeconds().toString().padStart(2, '0');
    return `${d}/${m}/${y} ${hh}:${mm}:${ss}`;
  };

  render() {
    return (
      <div className="container">
        <h2>Danh sách công việc</h2>
        <table className="todo-table">
          <thead>
            <tr>
              <th>STT</th>
              <th>Tên công việc</th>
              <th>Người thực hiện</th>
              <th>Trạng thái</th>
              <th>Thời gian tạo</th>
              <th>Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {this.state.tasks.map((task, index) => (
              <tr key={task.id}>
                <td>{index + 1}</td>
                <td>{task.name}</td>
                <td>{task.assign}</td>
                <td>
                  <span
                    className={`status ${task.status ? 'done' : 'pending'}`}
                  >
                    {task.status ? 'Hoàn thành' : 'Chưa hoàn thành'}
                  </span>
                </td>
                <td>{this.formatDate(task.created_at)}</td>
                <td>
                  <button className="btn edit">Sửa</button>
                  <button className="btn delete">Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
