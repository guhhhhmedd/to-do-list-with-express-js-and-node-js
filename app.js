const express = require("express"); 
const app = express(); 
app.set('view engine', 'ejs');
const port = 3000; 

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let todos = [
  { id: 1, task: "membuat peta", completed: false },
  { id: 2, task: "merancang peta", completed: false },
  { id: 3, task: "menandai rumah", completed: false },
  { id: 4, task: "merancang aplikasi", completed: false },
  { id: 5, task: "menjelaskan aplikasi", completed: false },
  { id: 6, task: "membuat aplikasi", completed: false },
  { id: 7, task: "mempresentasikan aplikasi", completed: false },
  { id: 8, task: "membuat laporan tentang aplikasi", completed: false },
  { id: 9, task: "melakukan seminar setelah selesai PKLI", completed: false },
  { id: 10, task: "selesai", completed: false },
];

// RUTE TAMPILAN (EJS)
app.get('/tampilan-todos', (req, res)=>{
  // Pastikan nama file di folder views adalah 'app.ejs' sesuai res.render ini
  res.render('app', {todos: todos});
});

// RUTE PROSES TAMBAH
app.post('/add-todo', (req, res) => {
    const newTask = {
        id: todos.length > 0 ? todos[todos.length - 1].id + 1 : 1, 
        task: req.body.taskName, 
        completed: false
    };
    todos.push(newTask);
    res.redirect('/tampilan-todos'); 
});

// RUTE PROSES HAPUS
app.post('/delete-todo/:id', (req, res) => {
    const id = parseInt(req.params.id);
    todos = todos.filter(t => t.id !== id);
    res.redirect('/tampilan-todos'); 
});

// RUTE PROSES EDIT (DARI POP-UP MODAL)
app.post('/update-todo/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);

    if (todo) {
        // 'newTaskName' berasal dari atribut name pada input di modal index.ejs
        todo.task = req.body.newTaskName; 
        res.redirect('/tampilan-todos');
    } else {
        res.status(404).send("Gagal mengupdate: ID tidak ditemukan");
    }
});

// --- Rute API JSON (Opsional, untuk testing di Postman) ---

app.post("/todos", (req, res) => {
  const newTodo = {
    id: todos.length + 1,
    task: req.body.task,
    completed: false,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.listen(port, () => {
  console.log(`Server jalan di http://localhost:${port}/tampilan-todos`);
});








// const express = require("express"); //import library express js untuk dijadikan website require('express') artinya: ambil module Express dari node_modules Disimpan ke variabel express
// const app = express(); //app digunakan untuk jadi dasar route misal untuk route app.get dll, express() itu untuk membuat contoh server
// app.set('view engine', 'ejs');
// const port = 3000; //ini adalah port untuk localhost

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));


// let todos = [
//   { id: 1, task: "membuat peta", completed: false },
//   { id: 2, task: "merancang peta", completed: false },
//   { id: 3, task: "menandai rumah", completed: false },
//   { id: 4, task: "merancang aplikasi", completed: false },
//   { id: 5, task: "menjelaskan aplikasi", completed: false },
//   { id: 6, task: "membuat aplikasi", completed: false },
//   { id: 7, task: "mempresentasikan aplikasi", completed: false },
//   { id: 8, task: "membuat laporan tentang aplikasi", completed: false },
//   { id: 9, task: "melakukan seminar setelah selesai PKLI", completed: false },
//   { id: 10, task: "selesai", completed: false },
// ];

// app.get('/tampilan-todos', (req, res)=>{
//   res.render('app', {todos: todos});
// });

// // ====================================
// // ini untuk mencari data array namun bisa mencari lebih spesifik dengan cara todo/multiple?=1,2
// // ====================================

// // app.get("/todos-multiple", (req, res) => {
// //   // jadi todos-multiple biar bisa mencari banyak data json dari URL, lalu mengubah jadi array angka [1, 4]
// //   const ids = req.query.ids.split(",").map((id) => parseInt(id));
// //   // Filter array todos: ambil semua item (t) yang id-nya ada di dalam array [ids]
// //   const filteredTodos = todos.filter((t) => ids.includes(t.id));
// //   // cara memanggilnya dengan http://localhost:3000/todos-multiple?ids=1,2
// //   if (filteredTodos.length > 0) {
// //     res.json(filteredTodos);
// //   } else {
// //     res.status(404).json({ message: "Data tidak ditemukan" });
// //   }
// // });


// // ====================================
// // ini untuk mencari data array
// // ====================================
// // app.get('/todos/:id', (req, res)=> {
// //     const todoId = parseInt(req.params.id);
// //     const todo = todos.find(t => t.id === todoId);

// //     if(todo){
// //         res.json(todo);
// //     }else{
// //         res.status(404).json({ message : 'Id tidak ditemukan' });
// //     }
// // });

// // Rute untuk menangani proses TAMBAH
// app.post('/add-todo', (req, res) => {
//     const newTask = {
//         id: todos.length > 0 ? todos[todos.length - 1].id + 1 : 1, // ID otomatis naik
//         task: req.body.taskName, // Mengambil data dari name="taskName" di form
//         completed: false
//     };
//     todos.push(newTask);
//     res.redirect('/tampilan-todos'); // Refresh halaman setelah tambah
// });

// // Rute untuk menangani proses HAPUS
// app.post('/delete-todo/:id', (req, res) => {
//     const id = parseInt(req.params.id);
//     todos = todos.filter(t => t.id !== id);
//     res.redirect('/tampilan-todos'); // Refresh halaman setelah hapus
// });

// app.post("/todos", (req, res) => {
//   const newTodo = {
//     id: todos.length + 1,
//     task: req.body.task,
//     completed: false,
//   };
//   todos.push(newTodo), res.status(201).json(newTodo);
// });


// app.put("/todos/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   const todo = todos.find((t) => t.id === id);
//   if (todo) {
//     todo.task = req.body.task || todo.task;
//     todo.completed =
//       req.body.completed !== undefined ? req.body.completed : todo.completed;
//     res.json(todo);
//   } else {
//     res.status(404).send("tugas tidak ditemukan");
//   }
// });

// app.delete("/todos/:id", (req, res) => {
//   const id = parseInt(res.params.id);
//   todos = todos.filter((t) => t.id !== id);
//   res.send(`tugas dengan ID ${id} sukses dihapus`);
// });

// app.listen(port, (req, res) => {
//   console.log(`Server jalan di http://localhost:${port}`);
// });


