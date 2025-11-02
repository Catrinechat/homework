import React from 'react';

const TablesPages = () => {
  return (
    <div>
               <h2>Таблица:</h2>
               <table className="table table-hover">
                   <thead className="table-dark">
                      <tr>
                            <th>ФИО</th>
                            <th>Email</th>
                            <th>Статус</th>
                      </tr>
                   </thead>
                   <tbody>
                       <tr className="table-success">
                           <td>Цветкова Екатерина Владимировна</td>
                           <td>cat@mail.ru</td>
                           <td><span className="badge bg-success">Пользователь активен</span></td>
                       </tr>
                       <tr className="table-warning">
                           <td>Жабин Сергей Иванович</td>
                           <td>cat@mail.ru</td>
                           <td><span className="badge bg-warning">Пользователь заблокирован</span></td>
                       </tr>
                       <tr className="table-danger">
                           <td>Черновоинов Иван Васильевич</td>
                           <td>cat@mail.ru</td>
                           <td><span className="badge bg-danger">Пользователь удалён</span></td>
                       </tr>
                   </tbody>
               </table>
    </div>
  )
}

export default TablesPages