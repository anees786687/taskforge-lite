import {createServer} from 'node:http';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { pathToFileURL } from 'node:url';


const PORT = process.env.PORT || 3000;
const HOST = '127.0.0.1';
const ELEMENTS_FP = path.join(import.meta.dirname,'elements');
const CONTENT_TYPE = {
    '.html' : 'text/html',
    '.css' : 'text/css',
    '.js' : 'text/javascript',
    '.jpeg' : 'image/jpeg',
    '.jpg' : 'image/jpeg',
    '.png' : 'image/png',
    '.ico' : 'image/x-icon'
}

function getContentType(filePath) {
    let ext = path.extname(filePath);
    return CONTENT_TYPE[ext] || 'application/byte-stream';
}

const server = createServer(async (req,res)=>{
    let url = new URL(req.url, 'http://' + req.headers.host);
    let pathname = url.pathname;
    
    if(pathname === '/' || pathname === '/index.html'){
        pathname = 'index.html';
    }

    if(pathname === '/health') {
        if(req.method === 'GET'){

            res.statusCode = 200;
            res.setHeader('Content-Type','application/json; charset=utf-8');
            res.end(JSON.stringify({
                "status" : "ok"
            }));
        }
        else{
            res.statusCode = 405;
            res.setHeader('Content-Type','application/json; charset=utf-8');
            res.setHeader('Allow', 'GET');
            res.end(JSON.stringify({
                'error' : 'Method Not Allowed'
            }));
        }
        return;
    }
   

    let filePath = path.join(ELEMENTS_FP,pathname);
    if(!filePath.startsWith(ELEMENTS_FP + path.sep)){
        res.statusCode = 403;
        res.setHeader('Content-Type','application/json; charset=utf-8');
        res.end(JSON.stringify({
            'error' : 'Forbidden'
        }));
        return;
    }

    try {
        let content = await fs.readFile(filePath);
        if(req.method !== 'GET'){
            res.statusCode = 405;
            res.setHeader('Content-Type','application/json; charset=utf-8');
            res.setHeader('Allow','GET');
            res.end(JSON.stringify({
                'error' : 'Method Not Allowed'
            }));
            return;
        }
        res.statusCode = 200;
        res.setHeader('Content-Type',getContentType(filePath));
        res.end(content);
    }
    catch(error){
        res.statusCode = 404;
        res.setHeader('Content-Type','application/json; charset=utf-8');
        res.end(JSON.stringify({
            'error' : 'Not Found'
        }));
    }
});

server.listen(PORT,HOST,()=>{
    console.log(`Server started on port ${PORT}. http://${HOST}:${PORT}`);
})
