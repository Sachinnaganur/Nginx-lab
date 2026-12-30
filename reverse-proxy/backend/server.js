const http = require ('http');
http.createServer((req,res) => {
	res.end('hello from node.js backend');
}).listen(3000);
