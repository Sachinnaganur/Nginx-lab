require('http').createServer((req,res) => {
	res.end('This is a standby backup server, there is no primary servers available to response so Response from server 3');
}).listen(3003);
