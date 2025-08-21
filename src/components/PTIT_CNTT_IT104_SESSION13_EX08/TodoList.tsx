import React, { Component } from 'react';
interface Task {
  id: number;
  name: string;
  assign: string;
  status: boolean;
  created_at: Date;
}
type StateType = {
  tasks: Task[];
};
function formatDate(date: Date): string {
  let day = String(date.getDate()).padStart(2, '0');
  let month = String(date.getMonth() + 1).padStart(2, '0');
  let year = date.getFullYear();
  let hour = String(date.getHours()).padStart(2, '0');
  let min = String(date.getMinutes()).padStart(2, '0');
  let second = String(date.getSeconds()).padStart(2, '0');
  return `${day}/${month}/${year} ${hour}:${min}:${second}`;
}

export default class TodoList extends Component<{}, StateType> {
  constructor(props: {}) {
    super(props);
    this.state = {
      tasks: [
        {
          id: 1,
          name: 'Thiết kế giao diện Header',
          assign: 'Nguyễn Văn A',
          status: false,
          created_at: new Date('2024-03-21T13:12:12'),
        },
        {
          id: 2,
          name: 'Thiết kế giao diện Footer',
          assign: 'Nguyễn Văn B',
          status: true,
          created_at: new Date('2024-03-21T15:10:50'),
        },
      ],
    };
  }

  renderStatus(status: boolean) {
    return (
      <span
        style={{
          padding: '2px 8px',
          color: status ? 'green' : 'red',
          border: `1px solid ${status ? 'lightgreen' : 'lightcoral'}`,
          backgroundColor: status ? '#d4edda' : '#f8d7da',
          borderRadius: '5px',
          fontSize: '14px',
        }}
      >
        {status ? 'Hoàn thành':'Chưa hoàn thành'}
      </span>
    );
  }
  render() {
    return (
      <div style={{ padding: '20px',margin:'10px',textAlign:'center'}}>
        <h2>Kết quả cần đạt được:</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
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
                <td style={{ textAlign: 'center' }}>{index + 1}</td>
                <td>{task.name}</td>
                <td>{task.assign}</td>
                <td>{this.renderStatus(task.status)}</td>
                <td>{formatDate(task.created_at)}</td>
                <td>
                  <button
                    style={{
                      backgroundColor: '#ffeeba',
                      border: 'none',
                      padding: '4px 8px',
                      marginRight: '5px',
                      borderRadius: '4px',
                    }}
                  >
                    Sửa
                  </button>
                  <button
                    style={{
                      backgroundColor: '#f5c6cb',
                      border: 'none',
                      padding: '4px 8px',
                      borderRadius: '4px',
                    }}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
