/* =========================================================
1) PRODUCT CRUD (E-commerce Admin)
========================================================= */
const products = [
	{ id: 1, title: 'iPhone 15', price: 1200, stock: 5 },
	{ id: 2, title: 'Samsung S24', price: 1000, stock: 8 },
]

function addProduct(title, price, stock) {
	const id = products.length ? products.at(-1).id + 1 : 1
	products.push({ id, title, price, stock })
}

function printProducts() {
	products.forEach(product => {
		console.log(
			`${product.id} - ${product.title} - $${product.price} - stock: ${product.stock}`,
		)
	})
}

function updateProduct(id, dataObj) {
	const product = products.find(p => p.id === id)
	if (product) {
		Object.assign(product, dataObj)
	}
}

function deleteProduct(id) {
	const index = products.findIndex(p => p.id === id)
	if (index !== -1) {
		products.splice(index, 1)
	}
}

/* =========================================================
2) USER CRUD (Admin Users)
========================================================= */
const users = [
	{ id: 1, fullName: 'Ali Valiyev', age: 23, isActive: true },
	{ id: 2, fullName: 'John Doe', age: 30, isActive: false },
]

function addUser(fullName, age) {
	const id = users.length ? users.at(-1).id + 1 : 1
	users.push({ id, fullName, age, isActive: true })
}

function printUsers() {
	users.forEach(user => {
		const status = user.isActive ? 'Active' : 'Inactive'
		console.log(`${user.id} - ${user.fullName} - ${user.age} yosh - ${status}`)
	})
}

function toggleUserStatus(id) {
	const user = users.find(u => u.id === id)
	if (user) {
		user.isActive = !user.isActive
	}
}

function deleteUser(id) {
	const index = users.findIndex(u => u.id === id)
	if (index !== -1) {
		users.splice(index, 1)
	}
}

/* =========================================================
3) TODO CRUD (Task Tracker)
========================================================= */
const todos = [
	{ id: 1, title: 'Learn JS', completed: false, priority: 'high' },
	{ id: 2, title: 'Build UI', completed: true, priority: 'medium' },
]

function addTodo(title, priority) {
	const id = todos.length ? todos.at(-1).id + 1 : 1
	todos.push({ id, title, completed: false, priority })
}

function printTodos() {
	todos.forEach(todo => {
		const mark = todo.completed ? '[x]' : '[ ]'
		console.log(
			`${todo.id} - ${todo.title} - ${mark} - priority: ${todo.priority}`,
		)
	})
}

function markTodo(id, completed) {
	const todo = todos.find(t => t.id === id)
	if (todo) {
		todo.completed = completed
	}
}

function deleteTodo(id) {
	const index = todos.findIndex(t => t.id === id)
	if (index !== -1) {
		todos.splice(index, 1)
	}
}

/* =========================================================
4) BLOG POST CRUD (CMS)
========================================================= */
const posts = [
	{ id: 1, title: 'React Tips', content: '....', views: 10, isPublished: true },
	{ id: 2, title: 'JS Arrays', content: '....', views: 0, isPublished: false },
]

function addPost(title, content) {
	const id = posts.length ? posts.at(-1).id + 1 : 1
	posts.push({ id, title, content, views: 0, isPublished: false })
}

function printPosts() {
	posts.forEach(post => {
		const status = post.isPublished ? 'Published' : 'Draft'
		console.log(`${post.id} - ${post.title} - views: ${post.views} - ${status}`)
	})
}

function updatePost(id, dataObj) {
	const post = posts.find(p => p.id === id)
	if (post) {
		Object.assign(post, dataObj)
	}
}

function deletePost(id) {
	const index = posts.findIndex(p => p.id === id)
	if (index !== -1) {
		posts.splice(index, 1)
	}
}

/* =========================================================
5) ORDER CRUD (Delivery / Shop Orders)
========================================================= */
const orders = [
	{ id: 1, customer: 'Nazira', total: 250, status: 'new' },
	{ id: 2, customer: 'Asadbek', total: 120, status: 'paid' },
]

function addOrder(customer, total) {
	const id = orders.length ? orders.at(-1).id + 1 : 1
	orders.push({ id, customer, total, status: 'new' })
}

function printOrders() {
	orders.forEach(order => {
		console.log(
			`${order.id} - ${order.customer} - $${order.total} - status: ${order.status}`,
		)
	})
}

function updateOrderStatus(id, status) {
	const order = orders.find(o => o.id === id)
	if (order) {
		order.status = status
	}
}

function deleteOrder(id) {
	const index = orders.findIndex(o => o.id === id)
	if (index !== -1) {
		orders.splice(index, 1)
	}
}

