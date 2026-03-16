const path = require("path");

// 1
function filepath() {
    console.log(
        {
            file:__filename , dir:__dirname
        }
    );
    
}
filepath()

// 2

  const filpath=__filename
function filename() {
   console.log(path.basename(filpath))
}
filename(filpath)

// 3

let x ={
  root: 'E:\\',
  dir: 'E:\\index\\Ass2',
  base: 'index.js',      
  ext: '.js',
  name: 'index'
}
function xx() {
    console.log(path.format(x));
    }
   xx()
 // or

 function yx(obj) {
    console.log(path.format(obj));
    }

   yx({
  root: 'E:\\',
  dir: 'E:\\index\\Ass2',
  base: 'index.js',      
  ext: '.js',
  name: 'index'
})

// 4

// filpath متعرفه في سطر16
function pat(filpath) {
    console.log(path.extname(filpath));
}
pat(filpath)


// 5

function pa(filpath) {
    let u=path.parse(filpath)
    
        console.log({
        Name: u.name,
        Ext: u.ext
    })
   
}
pa(filpath)
 
// 6


function pap(filpath) {
    console.log(path.isAbsolute(filpath));
}
pap(filpath)

// 7
//let y= {"src";"components"; "App.js"}
function join() {

    console.log(path.join("src","components","App.js"))
}
join()

// or
let y= ["src","components", "App.js"]
function joi() {

    console.log(path.join(...y))
}
joi()

// 8
function resolve() {
    let h= './index.js'
    console.log(path.resolve(h))
}
resolve()

// 9

function joins() {
 console.log(path.join('INDEX/exper','/index.js'))
}
joins()

//10

  const fs = require("fs")
 
//  const filedlet = 'E:/index/Ass2/file.txt'
//  function del() {
//      fs.unlink(filedlet,(err)=>{
//             if (err) {
//                 console.log(err);
                
//              } else {
//                 console.log(`the file ${path.basename(filedlet)} is deleted`);
                
//              }
//          }
//      )
// }
//  del()

// file اتحذف وانا بجرب مثال


//11

// function create() {

//     fs.mkdirSync("newFolder");
//     console.log("Success");
  
      
// }
// create() // تم انشاء ملف



//عملت comment عليهم لانو بيعمل ضغط في تيرمنال ولانو بتشغل من اول مره واجده بتحذف ملف وتاني بتنشا فولدر وهم بافعل اتحذف وتاني اتنشى

//12

const events = require('events');

 let event = new events.EventEmitter()
 event.on("start",(username)=>{
    console.log("Welcome event triggered! ");
    
 })
 event.emit("start")

//13

//const events = require('events');

 //let event = new events.EventEmitter()
 event.on("login",(username)=>{
    console.log(`User logged in :${username}`);
    
 })
 event.emit("login" ,"menna")

 // 14
 function read() {
   let data= fs.readFileSync('./text.txt','UTF-8')
    console.log( 
   `The file content => "${data}"`
     );

 }
 read()

 //15

 function asy() {
    fs.writeFile("./async.txt" ,"Async saved" ,(err)=>{
        if (err) {
            console.log(err);
            
        } else {
            console.log("done"); //لتاكيد فقط
            
        }
    })
 }
 asy() 

 // 16
 let fileline = "./text.txt"
 let exist = fs.existsSync(fileline)
 console.log(exist);
 //functionمش مطلوب في صيغه سؤال نعمل 


 //17
 const os =require("os")
 function sytem() {
    
    return{
             platform: os.platform(),   // لازم الاقواس لانهم دوال
        arch: os.arch() 

    }
    
    
 }
 console.log(sytem());
 
 